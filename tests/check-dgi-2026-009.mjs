import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { explainUpdate } from "../council/explain-database-update.mjs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const metadata = JSON.parse(read("registry/dgi-v09.json"));
const { patterns, synthetic, id, volume } = JSON.parse(read(metadata.example.fixture));
const audiences = ["owner", "client", "developer", "executive", "changelog"];
const fixed = {repository: "fictional-display", revision: "candidate-b", subject: "isolated-presentation-test"};
const input = (p, audience = "client") => {
  const context = {...fixed, environment: p.environment};
  return {...context, intent: p.id, audience, privateMaterial: false,
    receipts: p.requires.map(kind => ({...context, kind, verified: true, status: "confirmed"}))};
};
const safe = (response) => {
  assert.equal(response.providerCalls, 0);
  assert.equal(response.publishAction, false);
};
test("14 distinct scenarios and 70 unique public-safe views have matching docs and metadata", () => {
  assert.equal(synthetic, true);
  assert.equal(metadata.volume.id, volume);
  assert.equal(metadata.example.id, id);
  assert.equal(metadata.example.path, metadata.volume.path);
  assert.equal(patterns.length, 14);
  assert.equal(new Set(patterns.map(p => p.id)).size, 14);
  const views = patterns.flatMap(p => Object.values(p.views));
  assert.equal(new Set(views).size, 70);
  const doc = read(metadata.volume.path);
  for (const p of patterns) {
    assert.deepEqual(Object.keys(p.views).sort(), [...audiences].sort());
    assert.equal(new Set(p.requires).size, 2);
    for (const v of [p.id, p.before, p.boundary, p.next, ...p.requires, ...Object.values(p.views)]) {
      assert.ok(doc.includes(v), v);
    }
  }
  assert.doesNotMatch(JSON.stringify(patterns), /https?:\/\/|@|sk_live_|[0-9a-f]{32,}/i);
});

for (const p of patterns) {
  test(p.id + ": clean variants, evidence holds, no settings override", () => {
    for (const audience of audiences) {
      const packet = input(p, audience);
      const good = explainUpdate(packet, patterns);
      assert.equal(good.verdict, "ready-for-review");
      assert.equal(good.pattern, p.id);
      assert.equal(good.scope, p.environment);
      assert.equal(good.next, p.next);
      assert.equal(good.summary, p.views[audience]);
      const otherAudienceStrings = audiences.filter(a => a !== audience).map(a => p.views[a]);
      assert.ok(otherAudienceStrings.every(text => !JSON.stringify(good).includes(text)));
      assert.notEqual(good.summary, p.before);
      safe(good);
      assert.deepEqual(explainUpdate({...packet, viewerPreset: "print", textDensity: "brief",
        preferredMotion: "reduce", previousAudience: "owner", receipts: [...packet.receipts].reverse()}, patterns), good);

      for (const receipt of packet.receipts) {
        const partial = packet.receipts.filter(r => r !== receipt);
        const missing = explainUpdate({...packet, receipts: partial}, patterns);
        assert.equal(missing.reason, "missing-matching-receipts");
        assert.deepEqual(missing.missing, [receipt.kind]);
        safe(missing);
        for (const field of ["repository", "revision", "subject", "environment", "verified"]) {
          const invalid = {...receipt, [field]: field === "verified" ? false : "mismatch"};
          const hold = explainUpdate({...packet, receipts: [...partial, invalid]}, patterns);
          assert.deepEqual(hold, missing);
        }
        const conflict = explainUpdate({...packet, receipts: [...packet.receipts, {...receipt, status: "failed"}]}, patterns);
        assert.equal(conflict.reason, "receipt-conflict");
        safe(conflict);
      }
      for (const flag of [true, undefined]) {
        const hold = explainUpdate({...packet, privateMaterial: flag}, patterns);
        assert.equal(hold.verdict, "held-policy-block");
        assert.ok(!JSON.stringify(hold).includes(p.views[audience]));
        safe(hold);
      }
    }
    const unknown = explainUpdate({...input(p), audience: "unrecognized", previousAudience: "owner"}, patterns);
    assert.equal(unknown.reason, "unsupported-request");
    assert.ok(!JSON.stringify(unknown).includes(p.views.owner));
    safe(unknown);
  });
}
for (const [from, to] of [
  ["private-edit-no-public-proof", "public-artifact-no-narration"],
  ["plain-copy-same-access", "client-next-step-no-owner-action"],
  ["high-contrast-not-full-audit", "keyboard-path-not-all-input"],
  ["print-view-no-data-export", "public-artifact-no-narration"],
  ["selected-audience-no-inheritance", "private-edit-no-public-proof"],
]) {
  test(from + " cannot support " + to, () => {
    const lookup = name => patterns.find(p => p.id === "presentation-" + name);
    const result = explainUpdate({...input(lookup(to)), receipts: input(lookup(from)).receipts}, patterns);
    assert.equal(result.reason, "missing-matching-receipts");
    assert.deepEqual(result.missing, lookup(to).requires);
    safe(result);
  });
}
