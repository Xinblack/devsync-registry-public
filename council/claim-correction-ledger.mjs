// Pure offline projection. Every input must already be authorized and verified upstream.
export const actions = Object.freeze({
 healthy: 'keep', draft: 'replace-draft', hosted: 'propose-hosted-correction',
 delivered: 'propose-recipient-correction', unknown: 'hold-distribution-unknown',
 mismatch: 'hold-scope', conflict: 'hold-conflict', missing: 'hold-proof',
 revoked: 'hold-access', acknowledged: 'already-corrected',
});
const scalar = x => typeof x === 'string' && /^[a-z0-9][a-z0-9_.-]{0,119}$/.test(x);
const hash = x => typeof x === 'string' && /^[a-f0-9]{64}$/.test(x);
const keys = ['workspace','release','claim','surface','audience'];
export function planCorrection(scope, snapshot) {
  const result = (action) => Object.freeze({action, dispatch: false, providerCalls: 0});
  if (!scope || !snapshot || !keys.every(k=>scalar(scope[k])) ||
      !scalar(scope.originalId) || !hash(scope.originalDigest)) return result(actions.mismatch);
  if (snapshot.access !== 'allowed') return result(actions.revoked);
  if (!Array.isArray(snapshot.records)) return result(actions.missing);
  // Unauthorized records must have been removed upstream; off-scope receipts
  // are also excluded before ordering, deduplication, or conflict counting.
  const hits = snapshot.records.filter(e => e && keys.every(k => e[k] === scope[k]) &&
    e.originalId === scope.originalId && e.originalDigest === scope.originalDigest);
  const vocab = {evidence:['supports','retracts'], exposure:['draft','hosted','delivered'], correction:['acknowledged']};
  const byId = new Map(), stream = new Map();
  for (const e of hits) {
    if (!scalar(e.id) || !Number.isSafeInteger(e.sequence) || e.sequence < 1 ||
        !Object.hasOwn(vocab,e.kind) || !vocab[e.kind].includes(e.status) ||
        (e.kind === 'correction' && (!scalar(e.evidenceId) || !scalar(e.exposureId)))) return result(actions.conflict);
    const fields = [e.kind,e.sequence,e.status,e.evidenceId ?? null,e.exposureId ?? null];
    const fingerprint = JSON.stringify(fields);
    const previous = byId.get(e.id);
    if (previous && previous !== fingerprint) return result(actions.conflict);
    byId.set(e.id,fingerprint);
    const sk = e.kind + ':' + e.sequence;
    if (stream.has(sk) && stream.get(sk).id !== e.id) return result(actions.conflict);
    stream.set(sk,e);
  }
  const newest = kind => [...stream.values()].filter(e=>e.kind===kind).reduce((a,b)=>!a||a.sequence<b.sequence?b:a,null);
  const rank = {draft:0, hosted:1, delivered:2};
  const orderedExposure = [...stream.values()].filter(e=>e.kind==='exposure').sort((a,b)=>a.sequence-b.sequence);
  if (orderedExposure.some((e,i)=>i>0 && rank[e.status]<rank[orderedExposure[i-1].status])) return result(actions.conflict);
  const evidence = newest('evidence'), exposure = newest('exposure'), ack = newest('correction');
  if (!evidence) return result(actions.missing);
  if (evidence.status === 'supports') return result(actions.healthy);
  if (!exposure) return result(actions.unknown);
  if (ack?.evidenceId === evidence.id && ack?.exposureId === exposure.id) return result(actions.acknowledged);
  return result(actions[exposure.status]);
}
