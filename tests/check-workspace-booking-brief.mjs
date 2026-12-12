import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
const fixture = JSON.parse(readFileSync(new URL("../fixtures/workspace-booking-brief.json", import.meta.url)));
const guide = readFileSync(new URL("../volumes/DevBrief-Multi-Repository-Workspace-Briefs.md", import.meta.url), "utf8");
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");

// Synthetic model only. Not an implementation of authentication, webhook ingest or database RLS.
function project(data, audience) {
  const allowed = new Set(data.visible[audience] ?? []);
  const relevant = data.events
    .filter(row => allowed.has(row.repo))
    .filter(row => row.strong.length === 1 && row.strong[0] === data.approvedIssue);
  const changes = Array.from(new Map(relevant.map(row => [row.change, row])).values())
    .sort((a,b)=>a.change.localeCompare(b.change, "en"));
  const receipts = data.receipts.filter(receipt => allowed.has(receipt.repo) && changes.some(change =>
    change.repo === receipt.repo && change.change === receipt.change && change.revision === receipt.revision));
  return {changes, receipts};
}
function clientBrief(data) {
  const view = project(data, "client");
  const staging = view.receipts.some(row => row.environment === "staging" && row.kind === "screen_smoke_passed");
  const approvedFullOutcome = view.receipts.some(row => row.kind === "end_to_end_passed");
  return [
    ...(staging ? ["The booking screen is ready to review on staging."] : []),
    ...(approvedFullOutcome ? ["End-to-end booking was verified in the receipt's stated environment."] : ["End-to-end booking has not been verified."]),
  ].join(" ");
}

test("dedupes merge and push; weak and contradictory links do not auto-group", () => {
  assert.deepEqual(project(fixture, "owner").changes.map(r=>r.change), ["1001:pr:18","1002:pr:7","1003:migration:m2"]);
});
test("only receipts bound to permitted change and exact revision count", () => {
  assert.deepEqual(project(fixture, "owner").receipts.map(r=>r.environment), ["staging"]);
  assert.equal(project(fixture, "unknown").changes.length, 0);
});
test("client output equals the visible-only packet and is deterministic", () => {
  const reduced = {...fixture, events: fixture.events.filter(r=>r.repo==="1001"), receipts: fixture.receipts.filter(r=>r.repo==="1001")};
  const actual = "The booking screen is ready to review on staging. End-to-end booking has not been verified.";
  assert.equal(clientBrief(fixture), actual);
  assert.equal(clientBrief(reduced), actual);
  assert.equal(clientBrief({...fixture, events:[...fixture.events].reverse()}), actual);
  assert.ok(guide.includes(actual));
  assert.ok(readme.includes("volumes/DevBrief-Multi-Repository-Workspace-Briefs.md"));
});
