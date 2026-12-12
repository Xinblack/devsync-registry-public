import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {actions,planCorrection} from '../council/claim-correction-ledger.mjs';
const {cases} = JSON.parse(readFileSync(new URL('../fixtures/DGI-2026-013.json',import.meta.url),'utf8'));
for (const x of cases) test(x.id,()=>{
  assert.deepEqual(planCorrection(x.scope,x.snapshot),{action:x.expected,dispatch:false,providerCalls:0});
});
const base = cases.find(x=>x.id==='sent-quote-follow-ups');
const [ev,ex]=base.snapshot.records;
const action = (records, s=base.scope, access='allowed') => planCorrection(s,{access,records}).action;
test('identical replay, reverse order and cross-tenant noise are inert',()=>{
  assert.equal(action([ex,ev,ex,{...ex,workspace:'other-tenant',status:'contradictory'}]),actions.delivered);
});
test('duplicates that disagree are a hard hold',()=>assert.equal(action([ev,ex,{...ex,status:'hosted'}]),actions.conflict));
test('audience filter precedes fork detection',()=>assert.equal(action([ev,ex,{...ex,id:'external',audience:'internal'}]),actions.delivered));
test('different original IDs cannot authenticate the exposure',()=>assert.equal(action([ev,{...ex,originalId:'brief-v2'}]),actions.unknown));
test('unknown exposure vocabulary fails closed',()=>assert.equal(action([ev,{...ex,status:'accepted-send'}]),actions.conflict));
test('invalid scope returns a non-descriptive hold',()=>assert.equal(action([ev,ex],{...base.scope,originalDigest:'bad'}),actions.mismatch));
test('inaccessible snapshot is never read',()=>{
  assert.equal(planCorrection(base.scope,{access:'revoked',get records(){throw new Error('must not touch');}}).action,actions.revoked);
});
test('newer evidence supersedes an older retraction',()=>assert.equal(action([ev,ex,{...ev,id:'ev-2',sequence:2,status:'supports'}]),actions.healthy));
test('acknowledgement for prior evidence cannot close a new retraction',()=>{
  const ack={...base.scope,id:'ack-1',kind:'correction',status:'acknowledged',sequence:1,evidenceId:ev.id,exposureId:ex.id};
  assert.equal(action([ev,ex,ack,{...ev,id:'ev-2',sequence:2}]),actions.delivered);
});
test('delivery never silently regresses to draft-only',()=>assert.equal(action([ev,ex,{...ex,sequence:2,id:'ex-2',status:'draft'}]),actions.conflict));
test('input remains untouched and action grants no capability',()=>{
  const clone=structuredClone(base.snapshot);
  assert.deepEqual(planCorrection(base.scope,base.snapshot),{action:actions.delivered,dispatch:false,providerCalls:0});
  assert.deepEqual(base.snapshot,clone);
});
test('60 unique audience explanations and 12 exact claims',()=>{
  const lines=cases.flatMap(c=>Object.values(c.views));
  assert.equal(new Set(cases.map(c=>c.id)).size,12);
  assert.equal(lines.length,60);
  assert.equal(new Set(lines).size,60);
});
