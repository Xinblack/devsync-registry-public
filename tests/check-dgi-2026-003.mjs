import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { explainUpdate } from '../council/explain-database-update.mjs';

const { patterns } = JSON.parse(readFileSync(new URL('../fixtures/DGI-2026-003.json', import.meta.url)));
const audiences = ['owner', 'client', 'developer', 'changelog', 'executive'];
const scope = { revision: 'fixture-head', repository: 'fixture-repo', subject: 'fixture-change' };
const example = (p, audience = 'owner') => ({
  ...scope, intent: p.id, environment: p.environment, audience, privateMaterial: false,
  receipts: p.requires.map((kind) => ({ ...scope, environment: p.environment, kind, status: 'confirmed', verified: true })),
});
const byId = (id) => patterns.find((p) => p.id === id);
test('registry fixture has 14 unique patterns and no source-specific identifiers', () => {
  assert.equal(patterns.length, 14);
  assert.equal(new Set(patterns.map((p) => p.id)).size, 14);
  assert.doesNotMatch(JSON.stringify(patterns), /https?:\/\/|@|libfile_|sk_live_|[0-9a-f]{32,}/i);
});
for (const p of patterns) test(p.id + ' — five styles, exact repeatability, hard required receipts', () => {
  assert.deepEqual(Object.keys(p.views).sort(), [...audiences].sort());
  assert.ok(p.next);
  for (const audience of audiences) {
    const data = example(p, audience);
    const result = explainUpdate(data, patterns);
    assert.equal(result.verdict, 'ready-for-review');
    assert.equal(result.summary, p.views[audience]);
    assert.equal(result.providerCalls, 0);
    assert.equal(result.publishAction, false);
    assert.deepEqual(result, explainUpdate(data, patterns));
    for (const receipt of data.receipts) {
      const partial = { ...data, receipts: data.receipts.filter((r) => r !== receipt) };
      assert.deepEqual(explainUpdate(partial, patterns).missing, [receipt.kind]);
    }
  }
});
for (const key of ['repository', 'revision', 'subject', 'environment', 'verified']) test('rejects mismatching ' + key, () => {
  const packet = example(byId('billing-receipt'));
  packet.receipts[0][key] = key === 'verified' ? false : 'fixture-mismatch';
  assert.equal(explainUpdate(packet, patterns).verdict, 'held-evidence-missing');
});
for (const [have, requested] of [
  ['schema-staged', 'schema-applied'], ['schema-applied', 'backfill-reconciled'],
  ['rollback-runtime', 'rollback-data'], ['auth-retry', 'auth-policy'],
  ['webhook-replay', 'billing-receipt'], ['qa-head', 'qa-hosted'],
  ['recovery-tested', 'adoption-observed'], ['qa-head', 'repair-followup'],
]) test(have + ' cannot prove ' + requested, () => {
  const packet = example(byId(have));
  const result = explainUpdate({ ...packet, intent: requested, environment: byId(requested).environment }, patterns);
  assert.equal(result.verdict, 'held-evidence-missing');
  assert.equal(result.publishAction, false);
});
test('same-scope failed receipt wins over matching positive evidence', () => {
  const packet = example(byId('qa-hosted'));
  packet.receipts.push({ ...packet.receipts[0], status: 'failed' });
  const result = explainUpdate(packet, patterns);
  assert.equal(result.reason, 'receipt-conflict');
  assert.equal(result.providerCalls, 0);
  assert.equal(result.publishAction, false);
  assert.deepEqual(result, explainUpdate({...packet, receipts: [...packet.receipts].reverse()}, patterns));
});
test('privacy and unknown input fail closed; no queue or publish actions', () => {
  const packet = example(byId('qa-hosted'));
  const output = explainUpdate({...packet, privateMaterial: true}, patterns);
  assert.equal(output.verdict, 'held-policy-block');
  assert.equal(output.publishAction, false);
  assert.equal(explainUpdate({...packet, privateMaterial: undefined}, patterns).verdict, 'held-policy-block');
  assert.equal(explainUpdate({...packet, audience: 'public'}, patterns).verdict, 'held-evidence-missing');
  assert.equal(explainUpdate({...packet, intent: 'guess'}, patterns).verdict, 'held-evidence-missing');
  assert.equal(explainUpdate({...packet, subject: ''}, patterns).verdict, 'held-evidence-missing');
});
