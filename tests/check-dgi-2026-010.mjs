import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { explainUpdate } from "../council/explain-database-update.mjs";
const at = path => new URL("../" + path, import.meta.url);
const read = path => readFileSync(at(path), "utf8");
const json = path => JSON.parse(read(path));
const { volume, example } = json("registry/dgi-v10.json");
const fixture = json(example.fixture);
const { patterns } = fixture;
const audiences = ["owner", "client", "developer", "executive", "changelog"];
const scope = { repository:"imaginary-catalog", revision:"proposed-revision", subject:"explanation-evidence" };
const packet = (p, audience = "owner") => ({
  ...scope, audience, environment:p.environment, privateMaterial:false, intent:p.id,
  receipts:p.requires.map(kind=>({...scope, environment:p.environment, kind, verified:true, status:"confirmed"}))
});
const offline = result => { assert.equal(result.providerCalls,0); assert.equal(result.publishAction,false); };
test("Volume 10 has 14 distinct fixtures and 70 documented public-safe variants", () => {
  assert.equal(fixture.synthetic,true);
  assert.equal(fixture.id,example.id);
  assert.equal(fixture.volume,volume.id);
  assert.equal(example.path,volume.path);
  assert.equal(patterns.length,14);
  const old = Array.from({length:9}, (_,i)=>"fixtures/DGI-2026-00"+(i+1)+".json")
    .filter(path=>existsSync(at(path))).flatMap(path=>json(path).patterns ?? []);
  const ids=[...old,...patterns].map(p=>p.id);
  assert.equal(new Set(ids).size,ids.length);
  const views=patterns.flatMap(p=>Object.values(p.views));
  assert.equal(new Set(views).size,70);
  const historical=new Set(old.flatMap(p=>Object.values(p.views ?? {})));
  assert.ok(views.every(v=>!historical.has(v)));
  assert.doesNotMatch(JSON.stringify(patterns),/https?:|@|sk_live_|libfile_|[a-f0-9]{32,}/i);
  const doc=read(volume.path);
  for (const p of patterns) assert.ok([p.id,p.before,p.boundary,p.next,...p.requires,...Object.values(p.views)].every(x=>doc.includes(x)));
});
for (const p of patterns) test(p.id+" requires exact, nonconflicting receipts", () => {
  assert.deepEqual(Object.keys(p.views).sort(),[...audiences].sort());
  assert.equal(new Set(p.requires).size,2);
  for (const audience of audiences) {
    const req=packet(p,audience);
    const result=explainUpdate(req,patterns);
    assert.equal(result.verdict,"ready-for-review");
    assert.equal(result.summary,p.views[audience]);
    assert.equal(result.next,p.next);
    assert.notEqual(result.summary,p.before);
    offline(result);
    assert.deepEqual(explainUpdate({...req,receipts:[...req.receipts].reverse()},patterns),result);
    assert.deepEqual(explainUpdate({...req,receipts:[...req.receipts,...req.receipts]},patterns),result);
    for (const r of req.receipts) {
      const other=req.receipts.filter(x=>x!==r);
      const partial=explainUpdate({...req,receipts:other},patterns);
      assert.equal(partial.verdict,"held-evidence-missing");
      assert.deepEqual(partial.missing,[r.kind]);
      offline(partial);
      for (const field of ["repository","revision","subject","environment","verified"]) {
        const foreign={...r,[field]:field==="verified"?false:"different"};
        const hold=explainUpdate({...req,receipts:[...other,foreign]},patterns);
        assert.equal(hold.reason,"missing-matching-receipts");
        assert.deepEqual(hold.missing,[r.kind]);
        offline(hold);
      }
      for (const status of ["failed","pending","withdrawn"]) {
        const hold=explainUpdate({...req,receipts:[{...r,status},...req.receipts]},patterns);
        assert.equal(hold.reason,"receipt-conflict");
        offline(hold);
      }
    }
    const blocked=explainUpdate({...req,privateMaterial:true},patterns);
    assert.equal(blocked.verdict,"held-policy-block");
    offline(blocked);
    const wrong=explainUpdate({...req,environment:"production"},patterns);
    assert.equal(wrong.reason,"scope-unverified");
    offline(wrong);
  }
});
for (const [source,target] of [
  ["cache-key-policy-bump","role-downgrade-cache-denial"],
  ["role-downgrade-cache-denial","cache-key-policy-bump"],
  ["correction-not-new-deploy","head-change-receipt-stale"],
  ["correction-source-hold","correction-not-new-deploy"],
  ["council-duplicate-ballot","council-hard-veto"],
  ["assist-budget-cap","assist-fact-drift-block"],
  ["latency-cache-cohort-split","cost-usage-reconciliation"],
  ["candidate-rule-shadow-only","rollback-rule-version-draft"]
]) test(source+" cannot justify "+target,()=>{
  const from=patterns.find(x=>x.id===source), to=patterns.find(x=>x.id===target);
  assert.ok(from&&to);
  const expected=packet(to);
  const substitute=packet(from).receipts.map(r=>({...r,environment:to.environment}));
  const result=explainUpdate({...expected,receipts:substitute},patterns);
  assert.equal(result.verdict,"held-evidence-missing");
  assert.deepEqual(result.missing,to.requires);
  offline(result);
});
