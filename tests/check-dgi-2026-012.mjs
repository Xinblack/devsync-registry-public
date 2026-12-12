import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {preview} from '../scripts/preview-release-brief.mjs';
import {releaseLedger} from '../council/release-ledger.mjs';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
const {patterns,volume,synthetic}=JSON.parse(read('fixtures/DGI-2026-012.json'));
test('100 distinct public-safe views, indexed and documented',()=>{
  assert.equal(synthetic,true);
  assert.equal(preview(['--list']).length,20);
  const index=JSON.parse(read('registry/index.json'));
  assert.ok(index.volumes.some(v=>v.id===volume && v.path==='volumes/12-one-release-many-repos.md'));
  assert.ok(index.examples.some(e=>e.volume===volume && e.fixture==='fixtures/DGI-2026-012.json'));
  assert.ok(read('README.md').includes('volumes/12-one-release-many-repos.md'));
  const corpus=patterns.flatMap(p=>Object.values(p.views));
  assert.equal(corpus.length,100);
  assert.equal(new Set(corpus).size,100);
  for(const p of patterns) {
    assert.ok(read('volumes/12-one-release-many-repos.md').includes(p.next));
    for(const v of Object.values(p.views)) assert.ok(read('volumes/12-one-release-many-repos.md').includes(v));
  }
});
for(const p of patterns) test(p.id+' refuses missing, stale and conflicting evidence',()=>{
  const result=preview([p.id]);
  assert.equal(result.rows[0].evidence[p.primary],'confirmed');
  assert.deepEqual(result.copy,p.views);
  for(const audience of Object.keys(p.views)) {
    assert.deepEqual(preview([p.id,audience]).copy,{[audience]:p.views[audience]});
    for(const condition of ['missing','stale','conflict']) {
      const blocked=preview([p.id,audience,condition]);
      assert.equal(blocked.verdict,'hold'); assert.equal(blocked.copy,null);
      assert.equal(blocked.providerCalls,0); assert.equal(blocked.publishAction,false);
    }
  }
  assert.equal(result.providerCalls,0); assert.equal(result.publishAction,false);
});
const scope={workspace:'w',release:'r',repo:'app',revision:'sha',environment:'production'};
const input={workspace:'w',release:'r',members:[scope]};
const receipt={...scope,stage:'verified',verified:true,status:'confirmed'};
test('never credits wrong workspace, release, repo, revision or environment',()=>{
  for(const key of ['workspace','release','repo','revision','environment','verified']) {
    assert.equal(releaseLedger({...input,receipts:[{...receipt,[key]:'wrong'}]}).rows[0].evidence.verified,'unknown');
  }
});
test('duplicates do not widen scope and verification does not infer another stage',()=>{
  const x=releaseLedger({...input,receipts:[receipt,receipt]});
  assert.deepEqual(x.rows[0].evidence,{merged:'unknown',synced:'unknown',published:'unknown',verified:'confirmed'});
  assert.equal(x.conflict,false);
});
test('reported failure stays separate from missing and conflicting evidence',()=>{
  const failure={...receipt,status:'failed'};
  assert.equal(releaseLedger({...input,receipts:[failure]}).rows[0].evidence.verified,'failed');
  const one=releaseLedger({...input,receipts:[receipt,failure]});
  assert.equal(one.rows[0].evidence.verified,'conflict');
  assert.equal(one.conflict,true);
});
test('rejects empty and ambiguous manifests',()=>{
  for(const members of [[],[scope,scope],[null]]) assert.throws(()=>releaseLedger({...input,members,receipts:[]}));
});
