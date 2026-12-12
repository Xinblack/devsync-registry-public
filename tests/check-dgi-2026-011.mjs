import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { explainUpdate } from '../council/explain-database-update.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const { patterns, synthetic, volume } = JSON.parse(read('fixtures/DGI-2026-011.json'));
const catalog = JSON.parse(read('registry/index.json'));
const workbook = read('volumes/11-adaptive-council-learning.md');
const keys = ['owner', 'client', 'developer', 'executive', 'changelog'];
test('40 distinct documented explanations are discoverable, synthetic and not already in the catalog', () => {
  assert.equal(synthetic, true);
  assert.ok(catalog.volumes.some(v => v.id === volume));
  assert.equal(patterns.length, 8);
  assert.equal(new Set(patterns.flatMap(p => Object.values(p.views))).size, 40);
  const older = catalog.examples.filter(row => row.volume !== volume && row.fixture)
    .flatMap(row => JSON.parse(read(row.fixture)).patterns ?? []);
  assert.equal(new Set([...patterns, ...older].map(p=>p.id)).size, patterns.length + older.length);
  for (const p of patterns) {
    assert.ok(workbook.includes(p.before) && workbook.includes(p.boundary) && workbook.includes(p.next));
    assert.ok(Object.values(p.views).every(v=>workbook.includes(v) && v!==p.before));
  }
});
for (const p of patterns) test(p.id + ' stays private on evidence mismatch and never calls a model', () => {
  const scope = { repository: 'fictional-dgi', revision: 'draft-a', subject: 'same-case', environment: p.environment };
  const receipts = p.requires.map(kind=>({...scope,kind,verified:true,status:'confirmed'}));
  for (const audience of keys) {
    const packet = {...scope, receipts, audience, intent:p.id, privateMaterial:false};
    const yes = explainUpdate(packet, patterns);
    assert.equal(yes.verdict, 'ready-for-review');
    assert.equal(yes.summary, p.views[audience]);
    assert.equal(yes.next, p.next);
    for (const [mutation, reason] of [
      [{ receipts:receipts.slice(1) }, 'missing-matching-receipts'],
      [{ receipts:[{ ...receipts[0], subject:'wrong-case' }, ...receipts.slice(1)] }, 'missing-matching-receipts'],
      [{ receipts:[...receipts, {...receipts[0], status:'failed'}] }, 'receipt-conflict'],
      [{ privateMaterial:true }, 'redaction-unverified']
    ]) {
      const no = explainUpdate({...packet,...mutation}, patterns);
      assert.equal(no.reason, reason);
      assert.notEqual(no.summary, yes.summary);
      assert.equal(no.providerCalls, 0);
      assert.equal(no.publishAction, false);
    }
    assert.equal(yes.providerCalls, 0);
    assert.equal(yes.publishAction, false);
  }
});
