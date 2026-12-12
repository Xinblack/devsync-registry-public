import assert from "node:assert/strict";
import { test } from "node:test";
import { evaluateCandidate, promoteCandidate, rollbackCandidate } from "../council/adaptive-learning.mjs";

const scope = { tenant: "fictional-workspace", audience: "client" };
const state = Object.freeze({ ...scope, activeVersion: "v1", cacheEpoch: 9,
  history: Object.freeze(["v1"]), rollbackStack: Object.freeze([]) });
const candidate = { ...scope, version: "v2", baseVersion: "v1",
  evidenceDigest: "fictional-digest", proposedBy: "author" };
const bound = { ...scope, candidateVersion: "v2", baseVersion: "v1",
  evidenceDigest: "fictional-digest", verified: true };
const evidence = [
  { ...bound, phase: "example", status: "supports", sourceId: "source-a", exampleId: "example-a" },
  { ...bound, phase: "example", status: "supports", sourceId: "source-b", exampleId: "example-b" },
];
const shadow = { ...bound, phase: "shadow", status: "passed", runId: "run-a", cacheEpoch: 9 };
const review = { ...bound, phase: "promotion", status: "approved", reviewerId: "reviewer",
  eligible: true, shadowRunId: "run-a", cacheEpoch: 9 };
const revert = { ...scope, phase: "rollback", status: "approved", reviewerId: "reviewer",
  eligible: true, verified: true, cacheEpoch: 10, fromVersion: "v2", toVersion: "v1" };
const quiet = r => { assert.equal(r.providerCalls, 0); assert.equal(r.publishAction, false); };
const hold = (r, reason) => {
  assert.equal(r.status, "held"); assert.equal(r.reason, reason); assert.equal(r.state, undefined); quiet(r);
};

test("independent approved inputs yield only shadow eligibility", () => {
  const a = evaluateCandidate(state, candidate, evidence), b = evaluateCandidate(state, candidate, [...evidence].reverse());
  assert.equal(a.status, "shadow-eligible"); assert.deepEqual(a,b); assert.equal(a.state, undefined); quiet(a);
});
test("duplicates, same-source derivatives and renamed examples cannot manufacture independence", () => {
  for (const invalid of [[evidence[0], evidence[0]], [evidence[0], {...evidence[1],sourceId:"source-a"}],
    [evidence[0], {...evidence[1],exampleId:"example-a"}]])
    hold(evaluateCandidate(state,candidate,invalid),"independent-examples-missing");
});
test("cross-tenant, cross-audience, stale and unverified examples cannot qualify", () => {
  for (const mismatch of [{tenant:"other"}, {audience:"owner"}, {baseVersion:"v0"}, {candidateVersion:"stale"},
    {evidenceDigest:"stale"}, {verified:false}]) {
    hold(evaluateCandidate(state,candidate,[evidence[0],{...evidence[1],...mismatch}]),"independent-examples-missing");
  }
  hold(evaluateCandidate(state,{...candidate,audience:"owner"},evidence),"scope-mismatch");
});
test("contradiction and unknown matching evidence veto promotion despite majority", () => {
  for (const status of ["contradicts","withdrawn",undefined]) {
    const contrary={...evidence[0],status};
    hold(promoteCandidate(state,candidate,[contrary,...evidence],shadow,review),"contradictory-evidence");
  }
  const foreign={...evidence[0],status:"contradicts",tenant:"other"};
  assert.deepEqual(evaluateCandidate(state,candidate,[foreign,...evidence]),evaluateCandidate(state,candidate,evidence));
});
test("shadow pass is bound to current version, scope, digest and cache epoch", () => {
  for (const mismatch of [{evidenceDigest:"old"},{phase:"promotion"},{tenant:"other"},{cacheEpoch:8},{status:"failed"},{runId:""}])
    hold(promoteCandidate(state,candidate,evidence,{...shadow,...mismatch},review),"matching-shadow-pass-required");
});
test("self-promotion and activation from stale, unverified or mismatched approval are blocked", () => {
  for (const mismatch of [{reviewerId:"author"},{eligible:false},{verified:false},{shadowRunId:"different"},
    {audience:"owner"},{status:"pending"},{cacheEpoch:8}])
    hold(promoteCandidate(state,candidate,evidence,shadow,{...review,...mismatch}),"independent-approved-review-required");
});
test("approved promotion and exact rollback are immutable replacement values and invalidate cache", () => {
  const promoted=promoteCandidate(state,candidate,evidence,shadow,review);
  assert.equal(promoted.status,"promoted"); quiet(promoted);
  assert.deepEqual(promoted.state,{...state,activeVersion:"v2",cacheEpoch:10,history:["v1","v2"],rollbackStack:["v1"]});
  assert.equal(state.activeVersion,"v1");
  for (const mismatch of [{fromVersion:"v1"},{toVersion:"other"},{cacheEpoch:9},{eligible:false},{verified:false}])
    hold(rollbackCandidate(promoted.state,{...revert,...mismatch}),"matching-rollback-approval-required");
  hold(rollbackCandidate(promoted.state,{...revert,audience:"owner"}),"scope-mismatch");
  const restored=rollbackCandidate(promoted.state,revert);
  assert.equal(restored.status,"rolled-back"); quiet(restored);
  assert.deepEqual(restored.state,{...state,cacheEpoch:11,history:["v1","v2"]});
  hold(rollbackCandidate(restored.state,revert),"matching-rollback-approval-required");
  hold(evaluateCandidate(restored.state,candidate,evidence),"version-or-evidence-unpinned");
});
test("cache epoch must safely advance", () => {
  const e=Number.MAX_SAFE_INTEGER;
  hold(promoteCandidate({...state,cacheEpoch:e},candidate,evidence,{...shadow,cacheEpoch:e},{...review,cacheEpoch:e}),"cache-epoch-exhausted");
});

test("an independent pair can differ in different dimensions from the anchor", () => {
  const [anchor] = evidence;
  const sameSource = {...anchor, exampleId:"example-b"};
  const sameExample = {...anchor, sourceId:"source-b"};
  assert.equal(evaluateCandidate(state, candidate, [anchor, sameSource, sameExample]).status, "shadow-eligible");
  hold(evaluateCandidate(state, candidate, [anchor, sameSource, {...sameSource,exampleId:"example-c"}]), "independent-examples-missing");
});
