import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const fixture = JSON.parse(readFileSync(new URL("../fixtures/DGI-2026-001.json", import.meta.url), "utf8"));

/** Example adapter contract; not an import from production DevBrief. */
function referenceProjection(input) {
  const d = input.deploymentEvidence;
  return {
    feedLabel: input.feedState === "published" ? "Published" : "Draft",
    reviewLabel: input.reviewState === "completed" ? "Council review completed" : "Draft saved · AI review paused",
    deploymentLabel: d?.state === "succeeded" && d.environment === "production" && input.revision && d.revision === input.revision
      ? "Production deployment verified" : "Deployment unverified",
    publishAction: false,
  };
}

assert.equal(fixture.scenario.councilAgentNotesPresent, false);
for (const scenario of fixture.fixtureCases) {
  assert.deepEqual(referenceProjection(scenario.input), scenario.expected, scenario.id);
}
console.log(fixture.fixtureCases.length + " DGI reference projections passed");
