// Public projection after an upstream authorization/normalization step.
// This module never queries GitHub or authenticates a supplied grant/receipt.
import { releaseLedger } from './release-ledger.mjs';

const SHAPE = Object.freeze({
  merged: ['github-merge', 'repository', 'observed'],
  synced: ['builder-sync', 'preview', 'observed'],
  published: ['deployment', 'production', 'observed'],
  hostedCheck: ['journey', 'production', 'hosted'],
  localCheck: ['journey', 'local', 'local'],
  mockCheck: ['journey', 'local', 'mock'],
});
const label = value => typeof value === 'string' && /^[a-z0-9][a-z0-9-]{0,63}$/.test(value);
const repo = value => typeof value === 'string' && /^[1-9][0-9]{0,19}$/.test(value);
const revision = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const pr = value => value === null || Number.isSafeInteger(value) && value > 0;
const scope = value => value && repo(value.repoId) && pr(value.pr) && revision(value.sha);
const key = x => JSON.stringify([x.repoId, x.pr, x.sha]);
const invalid = () => ({ rows: [], verdict: 'hold', reason: 'review-projection-input', providerCalls: 0, publishAction: false });

export function publicWorkspaceBrief(packet) {
  // Generic errors and no echo, even if accidentally passed a raw or private field.
  if (!packet || packet.audience !== 'public' || packet.authorized !== true ||
      typeof packet.workspace !== 'string' || !packet.workspace ||
      typeof packet.release !== 'string' || !packet.release ||
      !Array.isArray(packet.members) || !Array.isArray(packet.receipts)) return invalid();

  // Both a public grant on the change and public allowlisting of the individual receipt are required.
  // Filter hidden rows BEFORE conflicts, aggregation, output ordering, and counts.
  const visible = new Map();
  const publicAliases = new Map();
  for (const member of packet.members) {
    if (member?.disclosure !== 'public' || member.approved !== true) continue;
    if (!scope(member) || (!label(member.alias) || !label(member.surface))) return invalid();
    const id = key(member);
    const existing = visible.get(id);
    const aliasOwner = publicAliases.get(member.alias);
    if ((existing && (existing.alias !== member.alias || existing.surface !== member.surface)) || (aliasOwner && aliasOwner !== id)) return invalid();
    visible.set(id, { alias: member.alias, surface: member.surface, stages: {} });
    publicAliases.set(member.alias, id);
  }
  for (const receipt of packet.receipts) {
    if (receipt?.disclosure !== 'public' || receipt.verified !== true ||
        receipt.workspace !== packet.workspace || receipt.release !== packet.release || !scope(receipt)) continue;
    const target = visible.get(key(receipt));
    const shape = typeof receipt.stage === 'string' && Object.hasOwn(SHAPE, receipt.stage) ? SHAPE[receipt.stage] : null;
    if (!target || !shape || !['confirmed', 'failed'].includes(receipt.status) ||
        receipt.kind !== shape[0] || receipt.environment !== shape[1] || receipt.mode !== shape[2] ||
        (receipt.stage !== 'merged' && receipt.surface !== target.surface) ||
        (receipt.stage === 'hostedCheck' && receipt.cohort !== 'public')) continue;
    (target.stages[receipt.stage] ??= new Set()).add(receipt.status);
  }

  const rows = [...visible.entries()].map(([change, row]) => {
    const [repoId, , sha] = JSON.parse(change);
    const recs = [];
    for (const [source, stage] of [['merged','merged'], ['synced','synced'], ['published','published'], ['hostedCheck','verified']]) {
      for (const status of row.stages[source] ?? []) recs.push({ workspace: packet.workspace, release: packet.release,
        repo: repoId, revision: sha, environment: 'public-projection', stage, status, verified: true });
    }
    // Reuse Volume 12's disposition logic after each source environment has been validated.
    const { rows: [result], conflict } = releaseLedger({
      workspace: packet.workspace, release: packet.release, members: [{ repo: repoId, revision: sha, environment: 'public-projection' }], receipts: recs,
    });
    const stateOf = stage => {
      const values = row.stages[stage];
      return values?.size > 1 ? 'conflict' : [...(values ?? [])][0] ?? 'unknown';
    };
    const evidence = {
      merged: result.evidence.merged, previewSynced: result.evidence.synced, published: result.evidence.published,
      hosted: result.evidence.verified, local: stateOf('localCheck'), mock: stateOf('mockCheck'),
    };
    const outcome = conflict ? 'hold-conflict'
      : evidence.published === 'failed' || evidence.hosted === 'failed' ? 'hold-observed-failure'
      : evidence.published === 'confirmed' && evidence.hosted === 'confirmed' ? 'public-journey-confirmed'
      : evidence.published === 'confirmed' ? 'published-hosted-journey-unconfirmed'
      : evidence.merged === 'confirmed' ? 'merged-publication-unconfirmed'
      : 'hold-missing-release-proof';
    // Deliberately no raw payload, IDs, SHA, href, private count, or explanatory model call.
    return { component: row.alias, evidence, outcome };
  }).sort((a, b) => a.component === b.component ? 0 : a.component < b.component ? -1 : 1);
  return { rows, verdict: rows.length ? 'public-slice-only' : 'hold',
    ...(rows.length ? {} : { reason: 'no-approved-public-changes' }), providerCalls: 0, publishAction: false };
}
