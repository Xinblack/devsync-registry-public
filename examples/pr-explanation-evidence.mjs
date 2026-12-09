// Synthetic fixture projector. The application must authenticate source records
// upstream. This file does not trust commit prose or perform any write.
const modes = new Set(["owner", "technical", "changelog"]);
const styleModes = Object.freeze({
  "Detailed Brief": "owner", "Executive Brief": "owner", "Client Friendly": "owner",
  "Launch / Milestone": "changelog", "Technical Stakeholder": "technical",
  "Extended breakdown": "technical",
});
const scopes = new Set(["pull-request", "child-commit"]);
const nonempty = (value) => typeof value === "string" && value.trim().length > 0;

export function projectPrEvidence(input) {
  if (!scopes.has(input?.scope) || !nonempty(input.prId) || !nonempty(input.revision)
    || !nonempty(input.releaseRevision) || !Array.isArray(input.evidence)) return null;
  if (input.scope === "pull-request" && input.revision !== input.releaseRevision) return null;
  const evidence = input.evidence.filter((entry) => entry?.prId === input.prId && nonempty(entry.revision));
  const children = new Set(Array.isArray(input.includedRevisions) ? input.includedRevisions.filter(nonempty) : []);
  const matchesDiff = (item) => {
    if (item.kind !== "diff" || !nonempty(item.locator) || !nonempty(item.effect)) return false;
    if (input.scope === "child-commit") return item.scope === "child-commit" && item.revision === input.revision;
    return (item.scope === "pull-request" && item.revision === input.revision)
      || (item.scope === "child-commit" && children.has(item.revision));
  };
  const effects = [...new Set(evidence.filter(matchesDiff).map(({effect}) => effect))];
  const receipts = evidence.filter(({revision}) => revision === input.releaseRevision);
  const merged = receipts.some(({kind,state}) => kind === "merge" && state === "merged");
  const deploys = receipts.filter(({kind,state}) => kind === "deployment" && state === "succeeded");
  const deployment = deploys.some(({environment}) => environment === "production")
    ? "production-verified" : deploys.some(({environment}) => environment === "preview") ? "preview-verified" : "unverified";
  const targets = [...new Set(Array.isArray(input.expectedMigrationIds) ? input.expectedMigrationIds.filter(nonempty) : [])];
  const migrationRuns = receipts.filter(({kind,state,environment}) => kind === "migration-execution"
    && state === "succeeded" && environment === "production");
  const stagingGuard = receipts.some(({kind,locator}) => kind === "staging-guard" && nonempty(locator));
  const migration = targets.length && targets.every((id) => migrationRuns.some(({migrationId}) => migrationId === id))
    ? "production-verified" : stagingGuard ? "staging-guard-only" : "not-indicated";
  return { effects, pr: merged ? "merged" : "unverified", deployment, migration,
    feed: input.feed === "draft" ? "draft" : "unverified",
    review: input.review === "held-as-draft" ? "held-as-draft" : "unverified",
    generation: input.generation === "offline-fallback" ? "offline-fallback" : "unverified",
    authority: "preview-only" };
}

export function suggestPrExplanation(record, mode) {
  if (!modes.has(mode)) return null;
  const state = projectPrEvidence(record?.input);
  const expected = record?.input?.expectedEffects;
  const text = record?.copy?.[mode];
  if (!state || !Array.isArray(expected) || !expected.length || !expected.every((effect) => state.effects.includes(effect))
    || !["pr", "deployment", "migration", "feed"].every((key) => state[key] === record.labels?.[key])
    || !["review", "generation"].every((key) => state[key] === (record.labels?.[key] ?? "unverified"))
    || !nonempty(text)) return null;
  // Curated, trustworthy regex patterns for this offline fixture only.
  if (!Array.isArray(record.antiClaims) || record.antiClaims.some(({pattern}) => new RegExp(pattern,"i").test(text))) return null;
  return { mode, text, ...state };
}

export function suggestPrStyle(record, style) {
  if (!Object.hasOwn(styleModes, style)) return null;
  const base = suggestPrExplanation(record, styleModes[style]);
  const text = record?.styleCopy?.[style];
  if (!base || !nonempty(text) || record.antiClaims.some(({pattern}) => new RegExp(pattern,"i").test(text))) return null;
  return { ...base, text, style, visibility: "internal-draft-preview" };
}
