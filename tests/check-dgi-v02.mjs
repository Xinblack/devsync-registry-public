import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { relatedExamples, responseFor } from '../examples/explanation-routing-v02.mjs';

const fixture = JSON.parse(readFileSync(new URL('../fixtures/DGI-V02.json', import.meta.url)));
const examples = fixture.examples;
const [guide, account, format, rollup, , , published, preview] = examples;

test('eight unique synthetic examples with explicit audience variants and valid neighbor IDs', () => {
  assert.equal(examples.length, 8);
  assert.equal(new Set(examples.map(x => x.id)).size, 8);
  for (const x of examples) {
    assert.ok(x.owner && x.technical && x.release);
    assert.ok(Object.hasOwn(x, 'client'));
    assert.ok(x.input.sources.length && x.input.nonEffects.length);
    assert.ok(x.similar.length >= 2);
    for (const id of x.similar) assert.ok(id !== x.id && examples.some(y => y.id === id));
  }
});
test('closest analogs do not invent project facts', () => {
  assert.deepEqual(relatedExamples(examples, guide.id, 1), ['DGI-V02-E05']);
  assert.deepEqual(relatedExamples(examples, account.id, 1), ['DGI-V02-E06']);
  assert.deepEqual(relatedExamples(examples, format.id, 1), ['DGI-V02-E07']);
  assert.deepEqual(relatedExamples(examples, rollup.id, 1), ['DGI-V02-E08']);
  assert.deepEqual(relatedExamples(examples, 'unknown'), []);
});
test('a branch and a completed review do not establish publication', () => {
  assert.equal(responseFor(guide, 'owner', {actor:'owner'}).source, 'branch');
  const state = responseFor(format, 'release', {actor:'owner'});
  assert.equal(state.review, 'reviewed');
  assert.equal(state.feed, 'draft');
  assert.equal(state.deployment, 'unverified');
});
test('matching production, preview-only, and different revisions stay separate', () => {
  assert.equal(responseFor(rollup, 'release', {actor:'owner'}).deployment, 'unverified');
  assert.equal(responseFor(preview, 'release', {actor:'owner'}).deployment, 'preview-only');
  assert.equal(responseFor(published, 'release', {actor:'owner'}).deployment, 'production-verified');
});
test('role-specific and approved client responses fail closed', () => {
  const viewer = {actor:'client', clientAccess:true};
  const owner = {actor:'owner', clientAccess:true};
  assert.equal(responseFor(account, 'client', owner), null);
  assert.equal(responseFor(account, 'technical', owner), null);
  assert.equal(responseFor(account, 'technical', viewer), null);
  assert.equal(responseFor(format, 'client', viewer), null);
  assert.equal(responseFor(format, 'client', owner).visibility, 'review-preview');
  assert.equal(responseFor(published, 'client', {actor:'client', clientAccess:false}), null);
  assert.equal(responseFor(published, 'client', {actor:'unknown', clientAccess:true}), null);
  assert.deepEqual(responseFor(published, 'client', viewer), {
    summary: published.client, visibility:'approved-client-copy',
  });
  const stale = structuredClone(published);
  stale.input.clientApproval.revision = 'old-revision';
  assert.equal(responseFor(stale, 'client', viewer), null);
});
test('missing evidence or an unknown mode produces no summary', () => {
  const missing = structuredClone(guide);
  missing.input.sources = [];
  assert.equal(responseFor(missing, 'owner', {actor:'owner'}), null);
  assert.equal(responseFor(guide, 'publish', {actor:'owner'}), null);
});
