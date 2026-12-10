import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { assessEvidence } from '../council/evaluate-offline.mjs';

const f = JSON.parse(readFileSync(new URL('../fixtures/DGI-2026-002.json', import.meta.url)));
test('four research patterns contain owner, client and developer views without raw evidence', () => {
  assert.equal(f.patterns.length, 4);
  for (const p of f.patterns) {
    assert.equal(Object.keys(p.exampleOutputs).length, 3);
    assert.ok(p.requiredSignals.length >= 3 && p.next);
  }
  assert.doesNotMatch(JSON.stringify(f), /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|35%|libfile_/i);
});
for (const s of f.scenarios) test(s.id, () => {
  const packet = {
    revision: 'current', claimsDeploy: s.claimsDeploy, privateMaterial: s.privateMaterial,
    evidenceVerified: s.checked, danglingReference: s.danglingReference,
    ...(s.deploySha ? { deploymentReceipt: { revision: s.deploySha, environment: 'production', state: 'succeeded' } } : {}),
  };
  const result = assessEvidence(packet);
  assert.equal(result.verdict, s.expected);
  assert.deepEqual(result, assessEvidence(packet));
  assert.equal(result.providerCalls, f.defaultProviderBudget);
  assert.equal(result.publishAction, false);
  if (s.deploySha !== 'current') assert.equal(result.deployment, 'unverified');
});
