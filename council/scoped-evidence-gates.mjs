// Offline only. Input must be an authenticated, access-filtered evidence projection upstream.
const n = v => Number.isSafeInteger(v) && v >= 0;
const own = (x,k) => Object.hasOwn(x,k);
const allTrue = (x,fields) => fields.every(k=>own(x,k)&&x[k]===true);
const validId = x => typeof x === 'string' && /^[a-z0-9][a-z0-9_.-]{0,99}$/.test(x);
const gates = Object.freeze({
 14: [
  ['source-window',x=>x.scopeComplete===true],
  ['identity-and-counts',x=>[x.expected,x.restored,x.matched].every(n)&&x.expected===x.restored&&x.expected===x.matched],
  ['minor-unit-totals',x=>Number.isSafeInteger(x.sourceCents)&&Number.isSafeInteger(x.targetCents)&&x.sourceCents===x.targetCents],
  ['tenant-boundary',x=>x.isolated===true],
  ['read-and-write',x=>allTrue(x,['readPassed','writePassed'])],
 ],
 15: [
  ['observation',x=>allTrue(x,['complete','cohortMatches'])],
  ['deduplication',x=>x.distinct===true],
  ['stage-counts',x=>{
   const v=['approached','replies','attended','paid','cleared'].map(k=>x[k]);
   return v.every(n)&&v[0]>0&&v.every((a,i)=>i===0||v[i-1]>=a);
  }],
 ],
 16: [
  ['identity',x=>allTrue(x,['sameEvent','sameEnvironment','authenticated'])],
  ['terminal',x=>x.terminal==='success'],
  ['single-effect',x=>x.effects===1],
  ['downstream-readback',x=>x.readback===true],
 ],
 17: [
  ['exact-context',x=>allTrue(x,['revisionMatches','audienceMatches','environmentMatches'])],
  ...['keyboard','screenReader','physicalSafari'].map(k=>[k,x=>x.checks?.[k]==='pass']),
 ],
 18: [
  ['current-revision',x=>validId(x.sourceRev)&&x.sourceRev===x.targetRev],
  ['terms',x=>allTrue(x,['fieldsMatch','currencyMatch','cadenceMatch'])],
  ['authorized-cta',x=>x.linksMatch===true],
  ['approved-wording',x=>x.reviewed===true],
 ],
});
export function assessEvidence(volume, evidence, access='denied') {
  if (access!=='allowed') return {status:'hold',reasons:['access'],providerCalls:0,dispatch:false};
  if (!Number.isSafeInteger(volume)||!own(gates,volume)||!evidence||typeof evidence!=='object'||Array.isArray(evidence)) return {status:'hold',reasons:['shape'],providerCalls:0,dispatch:false};
  const reasons=gates[volume].filter(([,predicate])=>!predicate(evidence)).map(([code])=>code);
  return {status:reasons.length?'hold':'ready',reasons,providerCalls:0,dispatch:false};
}
