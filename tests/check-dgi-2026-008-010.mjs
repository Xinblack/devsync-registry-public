import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { explainUpdate } from '../council/explain-database-update.mjs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const parse = (path) => JSON.parse(read(path));
const catalog = parse('registry/index.json');
const readme = read('README.md');
import { preview } from '../scripts/preview-dgi.mjs';
const views = ['owner', 'client', 'developer', 'executive', 'changelog'];
const wanted = ['DGI-V08', 'DGI-V09', 'DGI-V10'];
const ink = wanted.map(id => {
  const volume = catalog.volumes.find(row => row.id === id);
  const example = catalog.examples.find(row => row.volume === id);
  assert.ok(volume && example, id + ' must be discoverable');
  return { id, volume, example, fixture: parse(example.fixture) };
});
const all = ink.flatMap(({ fixture }) => fixture.patterns);
const scope = { repository: 'fictional-workspace', revision: 'exact-change', subject: 'example' };

test('the trilogy is discoverable and does not shadow existing router intents', () => {
  const existing = catalog.examples
    .filter(x => !wanted.includes(x.volume))
    .flatMap(x => x.fixture ? parse(x.fixture).patterns ?? [] : []);
  const ids = [...existing, ...all].map(p => p.id);
  assert.equal(new Set(ids).size, ids.length);
  const variants = all.flatMap(p => Object.values(p.views));
  assert.equal(new Set(variants).size, variants.length);
  assert.ok(all.length >= 36);
  assert.doesNotMatch(JSON.stringify(all), /libfile_|sk_live_|[\\w.+-]+@[\\w.-]+\\.[A-Za-z]{2,}/i);
  for (const { id, volume, example, fixture } of ink) {
    assert.ok(readme.includes(volume.path));
    assert.ok(read(volume.path).length > 2000);
    assert.equal(example.status, 'ready-for-developer-review');
    assert.equal(fixture.synthetic, true);
    assert.equal(fixture.volume, id);
    assert.ok(fixture.patterns.length >= 12);
  }
});

for (const pattern of all) test(pattern.id + ' renders repeatably or holds without external calls', () => {
  assert.equal(new Set(pattern.requires).size, pattern.requires.length);
  assert.ok(pattern.requires.length >= 1);
  const receiptScope = { ...scope, environment: pattern.environment, verified: true };
  const receipts = pattern.requires.map(kind => ({ ...receiptScope, kind, status: 'confirmed' }));
  for (const audience of views) {
    const packet = { ...scope, audience, intent: pattern.id, environment: pattern.environment, privateMaterial: false, receipts };
    const rendered = explainUpdate(packet, all);
    assert.equal(rendered.verdict, 'ready-for-review');
    assert.equal(rendered.summary, pattern.views[audience]);
    assert.ok(rendered.summary?.trim());
    assert.equal(rendered.providerCalls, 0);
    assert.equal(rendered.publishAction, false);
    assert.deepEqual(explainUpdate({ ...packet, receipts: [...receipts].reverse() }, all), rendered);
    const [first, ...rest] = receipts;
    for (const [rewrite, reason] of [
      [{ receipts: [{ ...first, revision: 'different' }, ...rest] }, 'missing-matching-receipts'],
      [{ receipts: [{ ...first, environment: 'wrong-environment' }, ...rest] }, 'missing-matching-receipts'],
      [{ receipts: [...receipts, { ...first, status: 'failed' }] }, 'receipt-conflict'],
      [{ privateMaterial: true }, 'redaction-unverified'],
    ]) {
      const held = explainUpdate({ ...packet, ...rewrite }, all);
      assert.equal(held.reason, reason);
      assert.notEqual(held.summary, rendered.summary);
      assert.equal(held.providerCalls, 0);
      assert.equal(held.publishAction, false);
    }
  }
});

test('offline preview switches views and demonstrates missing or stale evidence', () => {
  for (const number of ['08', '09', '10']) {
    const listed = preview([number, '--list']);
    assert.ok(listed.length >= 12);
    const [{ id }] = listed;
    assert.equal(preview([number, id, 'client']).client.verdict, 'ready-for-review');
    assert.equal(Object.keys(preview([number, id])).length, views.length);
    assert.equal(preview([number, id, 'client', 'missing']).client.reason, 'missing-matching-receipts');
    assert.equal(preview([number, id, 'client', 'stale']).client.reason, 'missing-matching-receipts');
    assert.equal(preview([number, id, 'client', 'conflict']).client.reason, 'receipt-conflict');
  }
  assert.throws(() => preview(['../', '--list']), /Usage/);
});
