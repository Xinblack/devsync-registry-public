// Public reference only. The caller authenticates principals, evidence and attestations.
// Decisions and replacement state are values only: no writes, model calls or publication.
const audiences = ["owner", "client", "developer", "executive", "changelog"];
const valid = x => typeof x === "string" && x.trim() === x && x.length > 0;
const scopeEqual = (a, b) => valid(a?.tenant) && a.tenant === b?.tenant &&
  audiences.includes(a.audience) && a.audience === b.audience;
const outcome = (status, reason, detail = {}) => ({
  status, reason, providerCalls: 0, publishAction: false, ...detail
});
const actionBound = (record, scope, candidate, phase) =>
  scopeEqual(record, scope) && record.candidateVersion === candidate.version &&
  record.baseVersion === candidate.baseVersion && record.evidenceDigest === candidate.evidenceDigest &&
  record.phase === phase && record.verified === true;
const validState = state => scopeEqual(state, state) && valid(state.activeVersion) &&
  Number.isSafeInteger(state.cacheEpoch) && state.cacheEpoch >= 0 &&
  Array.isArray(state.history) && state.history.every(valid) &&
  Array.isArray(state.rollbackStack) && state.rollbackStack.every(v => state.history.includes(v)) &&
  new Set(state.history).size === state.history.length && state.history.includes(state.activeVersion) &&
  !state.rollbackStack.includes(state.activeVersion) &&
  new Set(state.rollbackStack).size === state.rollbackStack.length;

export function evaluateCandidate(state, candidate, evidence) {
  if (!validState(state) || !scopeEqual(state, candidate)) return outcome("held", "scope-mismatch");
  if (!valid(candidate.version) || candidate.baseVersion !== state.activeVersion ||
      state.history.includes(candidate.version) || !valid(candidate.evidenceDigest) ||
      !valid(candidate.proposedBy) || !Array.isArray(evidence))
    return outcome("held", "version-or-evidence-unpinned");

  const relevant = evidence.filter(row => actionBound(row, state, candidate, "example"));
  if (relevant.some(row => row.status !== "supports")) return outcome("held", "contradictory-evidence");
  // A pair must differ in both identities. Compare with the first valid record;
  // if each other record shares one identity with it, the two directions form a pair.
  let first, sourceOnly = false, exampleOnly = false, independent = false;
  for (const row of relevant) {
    if (!valid(row.sourceId) || !valid(row.exampleId)) continue;
    if (!first) { first = row; continue; }
    const sourceDiffers = first.sourceId !== row.sourceId;
    const exampleDiffers = first.exampleId !== row.exampleId;
    if (sourceDiffers && exampleDiffers) { independent = true; break; }
    sourceOnly ||= sourceDiffers;
    exampleOnly ||= exampleDiffers;
    if (sourceOnly && exampleOnly) { independent = true; break; }
  }
  if (!independent) return outcome("held", "independent-examples-missing");
  return outcome("shadow-eligible", "matching-independent-evidence");
}

export function promoteCandidate(state, candidate, evidence, shadow, review) {
  const eligible = evaluateCandidate(state, candidate, evidence);
  if (eligible.status !== "shadow-eligible") return eligible;
  if (!actionBound(shadow, state, candidate, "shadow") || shadow.status !== "passed" ||
      !valid(shadow.runId) || shadow.cacheEpoch !== state.cacheEpoch)
    return outcome("held", "matching-shadow-pass-required");
  if (!actionBound(review, state, candidate, "promotion") || review.status !== "approved" ||
      review.eligible !== true || !valid(review.reviewerId) || review.reviewerId === candidate.proposedBy ||
      review.shadowRunId !== shadow.runId || review.cacheEpoch !== state.cacheEpoch)
    return outcome("held", "independent-approved-review-required");
  if (state.cacheEpoch === Number.MAX_SAFE_INTEGER) return outcome("held", "cache-epoch-exhausted");
  return outcome("promoted", "approved-version-pinned", { state: {
    ...state, activeVersion: candidate.version, cacheEpoch: state.cacheEpoch + 1,
    history: [...state.history, candidate.version], rollbackStack: [...state.rollbackStack, state.activeVersion]
  }});
}

export function rollbackCandidate(state, approval) {
  if (!validState(state) || !scopeEqual(state, approval)) return outcome("held", "scope-mismatch");
  const previous = state.rollbackStack.at(-1);
  if (!previous || approval.phase !== "rollback" || approval.status !== "approved" ||
      approval.eligible !== true || approval.verified !== true || !valid(approval.reviewerId) ||
      approval.fromVersion !== state.activeVersion || approval.toVersion !== previous ||
      approval.cacheEpoch !== state.cacheEpoch)
    return outcome("held", "matching-rollback-approval-required");
  if (state.cacheEpoch === Number.MAX_SAFE_INTEGER) return outcome("held", "cache-epoch-exhausted");
  return outcome("rolled-back", "derived-cache-invalidated", { state: {
    ...state, activeVersion: previous, cacheEpoch: state.cacheEpoch + 1,
    history: [...state.history], rollbackStack: state.rollbackStack.slice(0, -1)
  }});
}
