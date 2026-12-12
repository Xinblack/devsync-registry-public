import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { explainUpdate } from '../council/explain-database-update.mjs';
const read = p => JSON.parse(readFileSync(new URL('../fixtures/' + p + '.json', import.meta.url)));
const {patterns} = read('DGI-2026-005');
const earlier = [3,4].flatMap(n => read('DGI-2026-00' + n).patterns);
const audiences = ['owner','client','developer','executive','changelog'];
const scope = {repository:'fictional-tool',revision:'reviewed-build',subject:'observed-effect'};
const packet = (p, audience = 'owner') => ({...scope, environment:p.environment, intent:p.id, audience,
  privateMaterial:false, receipts:p.requires.map(kind => ({...scope,kind,environment:p.environment,verified:true,status:'confirmed'}))});

test('20 new intents and 100 unique new sanitized explanations', () => {
  assert.equal(patterns.length,20);
  assert.equal(new Set([...earlier,...patterns].map(p=>p.id)).size,earlier.length+20);
  const current = patterns.flatMap(p=>Object.values(p.views));
  const prior = new Set(earlier.flatMap(p=>Object.values(p.views)));
  assert.equal(new Set(current).size,100);
  assert.ok(current.every(v=>!prior.has(v)));
  assert.doesNotMatch(JSON.stringify(patterns), /https?:\/\/|@|libfile_|sk_live_|[0-9a-f]{32,}/i);
});

for(const p of patterns) test(p.id + ' keeps all audiences within the same evidence boundary', () => {
  assert.deepEqual(Object.keys(p.views).sort(), [...audiences].sort());
  assert.equal(new Set(p.requires).size,2);
  for(const audience of audiences){
    const req = packet(p,audience), ok = explainUpdate(req,patterns);
    assert.equal(ok.verdict,'ready-for-review');
    assert.equal(ok.summary,p.views[audience]);
    assert.equal(ok.next,p.next);
    assert.equal(ok.providerCalls,0);
    assert.equal(ok.publishAction,false);
    assert.deepEqual(explainUpdate({...req, receipts:[...req.receipts].reverse()},patterns),ok);
    for(const [index,receipt] of req.receipts.entries()){
      const partial=req.receipts.filter((_,i)=>i!==index);
      assert.deepEqual(explainUpdate({...req, receipts:partial},patterns).missing,[receipt.kind]);
      for(const key of ['repository','revision','subject','environment','verified']){
        assert.deepEqual(explainUpdate({...req,receipts:[...partial,{...receipt,[key]:key==='verified'?false:'unmatched'}]},patterns).missing,[receipt.kind]);
      }
      assert.equal(explainUpdate({...req,receipts:[...req.receipts,{...receipt,status:'failed'}]},patterns).reason,'receipt-conflict');
    }
    assert.equal(explainUpdate({...req,privateMaterial:true},patterns).verdict,'held-policy-block');
  }
});

for(const [weaker,stronger] of [
  ['redirect-link-contract','intent-without-confirmation'],
  ['scan-handoff-verified','old-links-future-only'],
  ['test-message-not-public','accepted-not-received'],
  ['outbound-approved-not-sent','accepted-not-received'],
  ['control-vs-lift','analytics-stage-joined'],
  ['release-artifact-mapped','partial-fallback-path'],
  ['payment-link-reachable','payout-reconciled']
]) test(weaker+' receipts do not justify '+stronger, () => {
  const all=[...patterns,...earlier];
  const weakest=all.find(p=>p.id===weaker), requested=all.find(p=>p.id===stronger);
  assert.ok(weakest && requested);
  const result=explainUpdate({...packet(requested), receipts:packet(weakest).receipts},all);
  assert.equal(result.verdict,'held-evidence-missing');
  assert.equal(result.providerCalls,0);
  assert.equal(result.publishAction,false);
});
