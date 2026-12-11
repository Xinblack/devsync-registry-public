import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { explainUpdate } from '../council/explain-database-update.mjs';

const read = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url)));
const { patterns } = read('../fixtures/DGI-2026-004.json');
const prior = read('../fixtures/DGI-2026-003.json').patterns;
const audiences = ['owner', 'client', 'developer', 'executive', 'changelog'];
const scope = { revision: 'reviewed-head', repository: 'synthetic-repo', subject: 'checked-change' };

function packet(pattern, audience = 'owner') {
  return { ...scope, intent: pattern.id, audience, privateMaterial: false, environment: pattern.environment,
    receipts: pattern.requires.map(kind => ({ ...scope, environment: pattern.environment, kind, verified: true, status: 'confirmed' })) };
}

test('40 additional scenario IDs, 200 distinct views, no earlier-pattern overlap or private identifiers', () => {
  const views = patterns.flatMap(p => Object.values(p.views));
  assert.equal(patterns.length, 40);
  assert.equal(new Set([...patterns, ...prior].map(p => p.id)).size, patterns.length + prior.length);
  assert.equal(views.length, 200);
  assert.equal(new Set(views).size, 200);
  assert.equal(new Set(patterns.map(p => p.exampleSubject)).size, 40);
  assert.doesNotMatch(JSON.stringify(patterns), /https?:\/\/|@|libfile_|sk_live_|[0-9a-f]{32,}/i);
});
for (const pattern of patterns) {
  test(pattern.id + ': five views, evidence binding, zero-cost private output', () => {
    assert.deepEqual(Object.keys(pattern.views).sort(), [...audiences].sort());
    assert.ok(pattern.next && pattern.requires.length >= 2);
    for (const audience of audiences) {
      const request = packet(pattern, audience);
      const result = explainUpdate(request, patterns);
      assert.equal(result.verdict, 'ready-for-review');
      assert.equal(result.summary, pattern.views[audience]);
      assert.equal(result.scope, pattern.environment);
      assert.equal(result.providerCalls, 0);
      assert.equal(result.publishAction, false);
      assert.deepEqual(result, explainUpdate({ ...request, receipts: [...request.receipts].reverse() }, patterns));
      for (const receipt of request.receipts) {
        const partial = request.receipts.filter(r => r !== receipt);
        assert.deepEqual(explainUpdate({ ...request, receipts: partial }, patterns).missing, [receipt.kind]);
        for (const key of ['revision', 'repository', 'environment', 'subject', 'verified']) {
          const wrong = [...partial, { ...receipt, [key]: key === 'verified' ? false : 'another-scope' }];
          assert.deepEqual(explainUpdate({ ...request, receipts: wrong }, patterns).missing, [receipt.kind]);
        }
        assert.equal(explainUpdate({ ...request, receipts: [...request.receipts, { ...receipt, status: 'failed' }] }, patterns).reason, 'receipt-conflict');
      }
    }
  });
}

for (const [have, need] of [
  ['queue-resumed', 'queue-drained'], ['charge-test-only', 'payout-reconciled'],
  ['backfill-paused', 'backfill-exceptions'], ['cohort-enable', 'feature-flag-off'],
  ['payment-authorized-not-captured', 'payout-reconciled'], ['dedupe-preview', 'dedupe-merged'],
  ['ci-skipped', 'browser-one-path'], ['telemetry-pipeline', 'conversion-recorded'],
  ['release-no-match', 'deploy-rejected'], ['permission-cache', 'tenant-isolation'],
]) test(have + ' cannot establish ' + need, () => {
  const to = patterns.find(p => p.id === need);
  const from = patterns.find(p => p.id === have);
  const evidence = from ? packet(from).receipts : [];
  const result = explainUpdate({ ...packet(to), receipts: evidence }, patterns);
  assert.equal(result.verdict, 'held-evidence-missing');
  assert.equal(result.publishAction, false);
});
