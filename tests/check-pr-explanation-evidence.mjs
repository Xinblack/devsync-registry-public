import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { projectPrEvidence, suggestPrExplanation, suggestPrStyle } from "../examples/pr-explanation-evidence.mjs";

const read = (relative) => readFileSync(new URL(relative, import.meta.url), "utf8");
const registry = JSON.parse(read("../registry/pr-explanation-repairs.json"));
const { records } = JSON.parse(read("../" + registry.fixtures));
const [handoff, returnFlow, merged, staging, preview, booking] = records;

test("valid registry targets, six unique training repairs, and 18 clean audience variants", () => {
  for (const path of [registry.guide,registry.fixtures,registry.reference,registry.tests]) assert.ok(read("../"+path));
  assert.equal(new Set(records.map(({id})=>id)).size,6);
  for (const record of records) {
    assert.ok(registry.labels.surface.includes(record.labels.surface));
    assert.ok(registry.labels.scope.includes(record.labels.scope));
    assert.ok(registry.labels.delivery.includes(record.labels.deployment));
    assert.ok(registry.labels.migration.includes(record.labels.migration));
    assert.equal(record.labels.scope,record.input.scope);
    assert.ok(record.antiClaims.length);
    for (const mode of registry.labels.variant) {
      const result = suggestPrExplanation(record,mode);
      assert.ok(result, record.id + " / " + mode);
      assert.equal(result.authority,"preview-only");
    }
  }
});

test("nested commit answers do not borrow a sibling or whole-PR behavior", () => {
  const input = { ...handoff.input, evidence: merged.input.evidence };
  assert.deepEqual(projectPrEvidence(input).effects,["handoff-single-navigation"]);
  assert.deepEqual(projectPrEvidence({...returnFlow.input,evidence:merged.input.evidence}).effects,["return-to-selected-design"]);
  const wrong = structuredClone(handoff);
  wrong.input.evidence = wrong.input.evidence.filter((item)=>item.kind!=="diff");
  assert.equal(suggestPrExplanation(wrong,"owner"),null);
});

test("rollup deduplicates declared commits, rejects unrelated or wrong revision evidence", () => {
  const input = structuredClone(merged.input);
  input.evidence.push({...input.evidence[0],revision:"example-outsider",effect:"invented-claim"});
  input.evidence.push({...input.evidence[0],prId:"example-other-pr",effect:"invented-claim"});
  assert.deepEqual(projectPrEvidence(input).effects,input.expectedEffects);
  assert.equal(projectPrEvidence(input).deployment,"unverified");
  assert.equal(projectPrEvidence(preview.input).deployment,"preview-verified");
  assert.equal(projectPrEvidence(preview.input).feed,"draft");
  const changed = structuredClone(preview);
  changed.input.evidence[2].environment = "production";
  assert.equal(projectPrEvidence(changed.input).deployment,"production-verified");
  assert.equal(suggestPrExplanation(changed,"owner"),null,"stale copy requires another review");
});

test("staging SQL is not a production migration; match all expected receipts separately", () => {
  const input = structuredClone(staging.input);
  input.expectedMigrationIds = ["example-live-1","example-live-2"];
  const receipt = {kind:"migration-execution",prId:input.prId,revision:input.releaseRevision,
    environment:"production",state:"succeeded",migrationId:"example-live-1"};
  assert.equal(projectPrEvidence(input).migration,"staging-guard-only");
  input.evidence.push(receipt);
  input.evidence.push({...receipt,migrationId:"example-live-2",revision:"example-old-r"});
  assert.equal(projectPrEvidence(input).migration,"staging-guard-only");
  input.evidence.push({...receipt,migrationId:"example-live-2"});
  assert.equal(projectPrEvidence(input).migration,"production-verified");
  assert.equal(projectPrEvidence(input).deployment,"unverified");
});

test("unsupported variants and red-line claims stay out of preview", () => {
  assert.equal(suggestPrExplanation(merged,"publish"),null);
  const bad = structuredClone(merged);
  bad.copy.owner = "Shipped to customers.";
  assert.equal(suggestPrExplanation(bad,"owner"),null);
  assert.equal(projectPrEvidence({scope:"child-commit"}),null);
});

test("six actual-style alternatives remain draft previews under offline fallback", () => {
  const result = projectPrEvidence(booking.input);
  assert.equal(result.review,"held-as-draft");
  assert.equal(result.generation,"offline-fallback");
  assert.equal(result.feed,"draft");
  assert.equal(result.deployment,"unverified");
  for (const style of registry.labels.style) {
    const copy = suggestPrStyle(booking,style);
    assert.ok(copy,style);
    assert.equal(copy.visibility,"internal-draft-preview");
    assert.equal(copy.authority,"preview-only");
  }
  const copy = structuredClone(booking);
  copy.styleCopy["Client Friendly"] = "The waitlist is live.";
  assert.equal(suggestPrStyle(copy,"Client Friendly"),null);
  assert.equal(suggestPrStyle(booking,"publish"),null);
});
