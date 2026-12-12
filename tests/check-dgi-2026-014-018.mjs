import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {assessEvidence} from '../council/scoped-evidence-gates.mjs';
const {cases}=JSON.parse(readFileSync(new URL('../fixtures/DGI-2026-014-018.json',import.meta.url),'utf8'));
for(const c of cases) test(c.volume+': '+c.id,()=>{
 const x=assessEvidence(c.volume,c.evidence,'allowed');
 assert.equal(x.status,c.expected);
 assert.equal(x.dispatch,false);
 assert.equal(x.providerCalls,0);
 assert.equal(x.reasons.length===0,c.expected==='ready');
});
const passing = id => structuredClone(cases.find(c=>c.volume===id&&c.expected==='ready').evidence);
test('denied access is a hard hold before reading evidence',()=>{
 const e=new Proxy({},{get(){throw Error('evidence read before authorization');}});
 assert.deepEqual(assessEvidence(14,e),{status:'hold',reasons:['access'],providerCalls:0,dispatch:false});
});
test('a receipt of one domain cannot be replayed as proof of another',()=>assert.equal(assessEvidence(16,passing(14),'allowed').status,'hold'));
test('unknown volume cannot reach the policy map',()=>assert.equal(assessEvidence('toString',{},'allowed').status,'hold'));
test('invalid numbers and partial negative deltas never render as outcomes',()=>{
 const e=passing(15);
 for(const x of [NaN,-1,Number.MAX_SAFE_INTEGER+1,'2']){
  assert.equal(assessEvidence(15,{...e,replies:x},'allowed').status,'hold');
 }
});
test('empty cohort cannot be treated as a verified zero percent',()=>{
 const e={...passing(15),approached:0,replies:0,attended:0,paid:0,cleared:0};
 assert.equal(assessEvidence(15,e,'allowed').status,'hold');
});
test('no numeric string quantity coerces into a record count',()=>assert.equal(assessEvidence(14,{...passing(14),restored:'240'},'allowed').status,'hold'));
test('receipt ready returns no capability or evidence fields',()=>assert.deepEqual(Object.keys(assessEvidence(16,passing(16),'allowed')).sort(),['dispatch','providerCalls','reasons','status']));
test('data and fixture are unchanged by evaluating',()=>{
 const e=passing(18), copy=structuredClone(e);
 assessEvidence(18,e,'allowed');
 assert.deepEqual(e,copy);
});
test('each domain has six cases and 30 distinct audience views',()=>{
 assert.equal(cases.length,30);
 for(let n=14;n<=18;n++){
  const sorted=cases.filter(c=>c.volume===n);
  assert.equal(sorted.length,6);
  const rendered=sorted.flatMap(c=>Object.values(c.views));
  assert.equal(rendered.length,30);
  assert.equal(new Set(rendered).size,30);
 }
});
