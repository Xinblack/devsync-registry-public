import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { explainUpdate } from "../council/explain-database-update.mjs";
const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const has = path => existsSync(new URL("../" + path, import.meta.url));
const json = path => JSON.parse(read(path));
const { id, volume, synthetic, patterns } = json("fixtures/DGI-2026-007.json");
const { volume: meta, example } = json("registry/dgi-v07.json");
const earlier = [3, 4, 5, 6].flatMap(n => {
  const path = "fixtures/DGI-2026-00" + n + ".json";
  return has(path) ? json(path).patterns : [];
});
const audiences = ["owner", "client", "developer", "executive", "changelog"];
const scope = { repository: "fictional-archive", revision: "candidate-a", subject: "observed-effect" };
const packet = (p, audience = "owner") => ({ ...scope, environment: p.environment, intent: p.id,
  audience, privateMaterial: false, receipts: p.requires.map(kind => ({ ...scope, environment: p.environment,
    kind, verified: true, status: "confirmed" })) });

test("self-contained catalog links 14 scenarios and 70 unique public-safe variants", () => {
  assert.equal(meta.id, volume);
  assert.equal(example.id, id);
  assert.equal(example.path, meta.path);
  assert.equal(example.fixture, "fixtures/DGI-2026-007.json");
  assert.equal(example.status, "ready-for-developer-review");
  assert.equal(synthetic, true);
  assert.equal(patterns.length, 14);
  const ids = [...earlier, ...patterns].map(p => p.id);
  assert.equal(new Set(ids).size, ids.length);
  const views = patterns.flatMap(p => Object.values(p.views));
  assert.equal(new Set(views).size, 70);
  const old = new Set(earlier.flatMap(p => Object.values(p.views)));
  assert.ok(views.every(v => !old.has(v)));
  assert.doesNotMatch(JSON.stringify(patterns), /https?:\/\/|@|libfile_|sk_live_|[0-9a-f]{32,}/i);
  const doc = read(meta.path);
  assert.match(doc, /Before \(hold\)/);
  for (const p of patterns) {
    assert.ok(doc.includes(p.id) && doc.includes(p.before) && doc.includes(p.boundary));
    assert.ok(Object.values(p.views).every(v => doc.includes(v) && v !== p.before));
  }
});

for (const p of patterns) test(p.id + ": all five views preserve scope, zero calls, and private holds", () => {
  assert.deepEqual(Object.keys(p.views).sort(), [...audiences].sort());
  assert.equal(new Set(p.requires).size, 2);
  for (const audience of audiences) {
    const req = packet(p, audience);
    const rendered = explainUpdate(req, patterns);
    assert.equal(rendered.verdict, "ready-for-review");
    assert.equal(rendered.summary, p.views[audience]);
    assert.equal(rendered.next, p.next);
    assert.notEqual(rendered.summary, p.before);
    assert.equal(rendered.providerCalls, 0);
    assert.equal(rendered.publishAction, false);
    assert.deepEqual(explainUpdate({ ...req, receipts: req.receipts.slice().reverse() }, patterns), rendered);
    for (const receipt of req.receipts) {
      const partial = req.receipts.filter(r => r !== receipt);
      assert.deepEqual(explainUpdate({ ...req, receipts: partial }, patterns).missing, [receipt.kind]);
      for (const key of ["repository", "revision", "subject", "environment", "verified"]) {
        const foreign = { ...receipt, [key]: key === "verified" ? false : "unmatched" };
        const hold = explainUpdate({ ...req, receipts: [...partial, foreign] }, patterns);
        assert.equal(hold.verdict, "held-evidence-missing");
        assert.deepEqual(hold.missing, [receipt.kind]);
        assert.equal(hold.providerCalls, 0);
      }
      const conflict = explainUpdate({ ...req, receipts: [...req.receipts, { ...receipt, status: "failed" }] }, patterns);
      assert.equal(conflict.reason, "receipt-conflict");
      assert.equal(conflict.publishAction, false);
    }
    assert.equal(explainUpdate({ ...req, privateMaterial: true }, patterns).verdict, "held-policy-block");
    assert.equal(explainUpdate({ ...req, environment: "production" }, patterns).reason, "scope-unverified");
  }
});
for (const [source, requested] of [
  ["snapshot-label-aged", "scheduled-window-not-final"],
  ["historical-boundary-valid-bars", "cohort-horizon-excluded"],
  ["display-dedupe-not-store-delete", "append-retry-preserves-records"],
  ["quest-stall-not-level-cap", "craft-transition-without-save-write"],
  ["identity-direct-link-not-handoff", "archive-offer-not-fulfilled"],
  ["preview-window-not-activation", "privilege-scoped-report-not-grant"],
]) test(source + " evidence cannot justify " + requested, () => {
  const from = patterns.find(p => p.id === source);
  const to = patterns.find(p => p.id === requested);
  assert.ok(from && to);
  const result = explainUpdate({ ...packet(to), receipts: packet(from).receipts }, patterns);
  assert.equal(result.verdict, "held-evidence-missing");
  assert.equal(result.providerCalls, 0);
  assert.equal(result.publishAction, false);
});
