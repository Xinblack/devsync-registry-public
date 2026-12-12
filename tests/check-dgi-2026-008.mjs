import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { explainUpdate } from "../council/explain-database-update.mjs";
const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const fixture = "fixtures/DGI-2026-008.json";
const { id, volume, synthetic, patterns } = JSON.parse(read(fixture));
const { volume: catalog, example } = JSON.parse(read("registry/dgi-v08.json"));
const audiences = ["owner", "client", "developer", "executive", "changelog"];
const identity = ["kind", "repository", "revision", "subject", "environment"];
const keys = [...identity, "status", "verified", "disclosure"];
const confirmed = p => p.sourceScopes.map(r => ({ ...r, status: "confirmed", verified: true }));

// Demonstration adapter for this fixture only. Production authenticity and clearance are upstream.
function reconcile(p, source, audience, privateMaterial = false) {
  const scope = { repository: "fictional-cross-repository-review", revision: "comparison-candidate",
    subject: p.id, environment: p.environment };
  if (privateMaterial !== false || source.some(r => Object.keys(r).some(key => !keys.includes(key)) ||
      !["public-safe", "status-only"].includes(r.disclosure))) {
    return explainUpdate({ ...scope, audience, intent: p.id, privateMaterial: true, receipts: [] }, patterns);
  }
  const receipts = p.sourceScopes.flatMap(expected => source.filter(r => r.verified === true &&
    r.disclosure === expected.disclosure && identity.every(k => r[k] === expected[k]))
    .map(r => ({ ...scope, kind: r.kind, verified: true, status: r.status })));
  return explainUpdate({ ...scope, audience, intent: p.id, privateMaterial: false, receipts }, patterns);
}

test("catalog, prose and 60 original usable views are aligned", () => {
  assert.equal(synthetic, true);
  assert.equal(example.id, id);
  assert.equal(example.volume, volume);
  assert.equal(catalog.id, volume);
  assert.equal(example.path, catalog.path);
  assert.equal(example.fixture, fixture);
  assert.equal(patterns.length, 12);
  assert.equal(new Set(patterns.map(p => p.id)).size, 12);
  assert.equal(new Set(patterns.flatMap(p => Object.values(p.views))).size, 60);
  assert.doesNotMatch(JSON.stringify(patterns), /https?:\/\/|@|libfile_|sk_live_|[0-9a-f]{32,}/i);
  const doc = read(catalog.path);
  for (const p of patterns) assert.ok([p.id, p.before, p.boundary, p.next, ...Object.values(p.views)].every(x => doc.includes(x)));
});

for (const p of patterns) test(p.id + ": five scoped views and exact-source negative checks", () => {
  assert.deepEqual(Object.keys(p.views).sort(), [...audiences].sort());
  assert.deepEqual(p.sourceScopes.map(s => s.kind), p.requires);
  assert.equal(new Set(p.requires).size, 2);
  const entries = confirmed(p);
  for (const audience of audiences) {
    const actual = reconcile(p, entries, audience);
    assert.equal(actual.verdict, "ready-for-review");
    assert.equal(actual.summary, p.views[audience]);
    assert.equal(actual.next, p.next);
    assert.notEqual(actual.summary, p.before);
    assert.deepEqual(reconcile(p, entries.slice().reverse(), audience), actual);
    assert.equal(actual.providerCalls, 0);
    assert.equal(actual.publishAction, false);
    assert.equal(reconcile(p, entries, audience, true).verdict, "held-policy-block");
    for (const entry of entries) {
      const partial = entries.filter(r => r !== entry);
      assert.deepEqual(reconcile(p, partial, audience).missing, [entry.kind]);
      for (const key of [...identity, "verified", "disclosure"]) {
        const wrong = { ...entry, [key]: key === "verified" ? false : key === "disclosure" ?
          (entry.disclosure === "status-only" ? "public-safe" : "status-only") : "foreign" };
        const held = reconcile(p, [...partial, wrong], audience);
        assert.equal(held.verdict, "held-evidence-missing");
        assert.deepEqual(held.missing, [entry.kind]);
        assert.equal(held.providerCalls, 0);
        assert.equal(held.publishAction, false);
      }
      const conflict = reconcile(p, [...entries, { ...entry, status: "contradicted" }], audience);
      assert.equal(conflict.reason, "receipt-conflict");
      assert.equal(conflict.publishAction, false);
    }
  }
});

for (const [from, to] of [[0,6],[1,2],[2,3],[7,8],[9,10],[10,11]]) {
  test(patterns[from].id + " cannot stand in for " + patterns[to].id, () => {
    const held = reconcile(patterns[to], confirmed(patterns[from]), "owner");
    assert.equal(held.verdict, "held-evidence-missing");
    assert.equal(held.publishAction, false);
  });
}

test("a public receipt does not carry restricted source data", () => {
  const target = patterns.find(p => p.id === "private-receipt-does-not-travel");
  for (const mutation of [{ rawPayload: "fixture marker" }, { disclosure: "private" }]) {
    const [one, two] = confirmed(target);
    const blocked = reconcile(target, [one, { ...two, ...mutation }], "client");
    assert.equal(blocked.verdict, "held-policy-block");
    assert.equal(blocked.publishAction, false);
    assert.doesNotMatch(blocked.summary, /fixture marker/);
  }
});
