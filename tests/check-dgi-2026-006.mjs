import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { simulateExplanationCouncil as run } from '../council/simulate-explanation-council.mjs';

const read = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const {patterns, corrections, synthetic} = read('fixtures/DGI-2026-006.json');
const audiences = ['owner', 'client', 'developer', 'executive', 'changelog'];
const roles = ['Evidence', 'Impact', 'Release & Privacy', 'Clarity'];
const packet = (p, audience = 'owner') => {
  const scope = { repository:'fictional-product', revision:'synthetic-revision', subject:p.id, environment:p.environment };
  return { ...scope, intent:p.id, audience, requestedClaim:p.allowedClaim, privateMaterial:false,
    receipts:p.requires.map(kind => ({ ...scope, kind, verified:true, status:'confirmed' })) };
};
const assertPrivate = (result) => {
  assert.equal(result.mode, 'simulated-rule-council');
  assert.equal(result.humanVotes, 0);
  assert.equal(result.providerCalls, 0);
  assert.equal(result.publishAction, false);
  assert.equal(result.reviewRequired, true);
  assert.deepEqual(result.votes.map(b => b.role), roles);
};
test('New synthetic scenarios only; every view is distinct and indexed', () => {
  assert.equal(synthetic,true);
  assert.equal(patterns.length,18);
  const previous = [3,4,5].flatMap(n => read('fixtures/DGI-2026-00' + n + '.json').patterns);
  const priorIds = new Set(previous.map(p=>p.id));
  const priorViews = new Set(previous.flatMap(p=>Object.values(p.views)));
  const views = patterns.flatMap(p=>Object.values(p.views));
  assert.equal(new Set(views).size,90);
  assert.equal(new Set(patterns.map(p=>p.id)).size,18);
  assert.ok(patterns.every(p=>!priorIds.has(p.id)));
  assert.ok(views.every(v=>!priorViews.has(v)));
  assert.doesNotMatch(JSON.stringify(patterns), /https?:\/\/|@|libfile_|sk_live_|[0-9a-f]{32,}/i);
  assert.equal(read('registry/index.json').examples.find(e=>e.id==='DGI-2026-006').fixture,'fixtures/DGI-2026-006.json');
});
for (const p of patterns) test(p.id + ' votes, audience boundaries and hard holds', () => {
  assert.deepEqual(Object.keys(p.views),audiences);
  for (const audience of audiences) {
    const req = packet(p, audience);
    const accepted = run(req,patterns);
    assertPrivate(accepted);
    assert.equal(accepted.verdict,'ready-for-review');
    assert.equal(accepted.summary,p.views[audience]);
    assert.deepEqual(accepted.votes.map(v=>v.decision),['pass','pass','pass','pass']);
    assert.deepEqual(run({...req,receipts:[...req.receipts].reverse()},patterns),accepted);

    const inflated = run({...req,requestedClaim:p.unsupportedClaim},patterns);
    assertPrivate(inflated);
    assert.equal(inflated.verdict,'held-rewrite-required');
    assert.equal(inflated.suggestedRewrite,p.views[audience]);
    assert.equal(inflated.votes.find(v=>v.role==='Impact').decision,'fail');
    assert.notEqual(inflated.summary,p.views[audience]);
    assert.equal(run({...req,requestedClaim:null},patterns).verdict,'held-rewrite-required');
  }

  const req = packet(p);
  for (const missing of req.receipts) {
    const partial = req.receipts.filter(r=>r.kind!==missing.kind);
    const hold = run({...req,receipts:partial},patterns);
    assertPrivate(hold);
    assert.equal(hold.verdict,'held-evidence-missing');
    assert.deepEqual(hold.missing,[missing.kind]);
    assert.equal(hold.suggestedRewrite,undefined);
    for(const field of ['repository','revision','subject','environment','verified']){
      const wrong = {...missing,[field]:field==='verified'?false:'wrong-scope'};
      const result = run({...req,receipts:[...partial,wrong]},patterns);
      assert.equal(result.verdict,'held-evidence-missing');
      assert.deepEqual(result.missing,[missing.kind]);
    }
    const conflict = run({...req,receipts:[...req.receipts,{...missing,status:'failed'}]},patterns);
    assert.equal(conflict.reason,'receipt-conflict');
    assert.equal(conflict.votes[0].decision,'fail');
  }

  for (const value of [true,undefined]){
    const confidential = run({...req,privateMaterial:value},patterns);
    assertPrivate(confidential);
    assert.equal(confidential.verdict,'held-policy-block');
    assert.equal(confidential.suggestedRewrite,undefined);
    assert.equal(confidential.votes.find(v=>v.role==='Release & Privacy').decision,'fail');
  }
});
test('Unknown intent, malformed subject or audience never guesses',()=>{
  const req=packet(patterns[0]);
  for(const patch of [{intent:'unregistered'},{subject:''},{audience:'unknown'}]){
    const result=run({...req,...patch},patterns);
    assertPrivate(result);
    assert.equal(result.verdict,'held-evidence-missing');
    assert.equal(result.suggestedRewrite,undefined);
  }
});

test('Correction records are negative examples, never approved templates', () => {
  assert.equal(corrections.length,3);
  for(const c of corrections){
    const p=patterns.find(x=>x.id===c.pattern);
    assert.equal(p.unsupportedClaim,c.failedClaim);
    assert.equal(c.correctionState,'candidate');
    const result=run({...packet(p),requestedClaim:c.failedClaim},patterns);
    assertPrivate(result);
    assert.equal(result.verdict,c.expectedVerdict);
    assert.equal(result.suggestedRewrite,p.views.owner);
    assert.ok(!Object.values(p.views).includes(c.rejectedDraft));
  }
});
