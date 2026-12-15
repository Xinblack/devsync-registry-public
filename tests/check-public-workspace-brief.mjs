import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publicWorkspaceBrief } from '../council/public-workspace-brief.mjs';

const member = Object.freeze({ repoId:'11', pr:7, sha:'a'.repeat(40), alias:'demo-gallery', surface:'browse', disclosure:'public', approved:true });
const sibling = Object.freeze({ repoId:'22', pr:7, sha:'a'.repeat(40), alias:'sample-editor', surface:'editor', disclosure:'public', approved:true });
const input = (members,receipts) => ({ workspace:'fictional-workspace', release:'sample-release', audience:'public', authorized:true, members, receipts });
const shape = {
  merged:['github-merge','repository','observed'],
  synced:['builder-sync','preview','observed'],
  published:['deployment','production','observed'],
  hostedCheck:['journey','production','hosted'],
  localCheck:['journey','local','local'],
  mockCheck:['journey','local','mock'],
};
function receipt(m,stage,override={}) {
  const [kind,environment,mode]=shape[stage];
  return { repoId:m.repoId, pr:m.pr, sha:m.sha, surface:m.surface, cohort:'public',
    workspace:'fictional-workspace',release:'sample-release',disclosure:'public',verified:true,status:'confirmed',
    stage,kind,environment,mode,...override };
}

test('private/unapproved changes and receipts are noninterfering even when malformed or conflicting', () => {
  const valid=receipt(member,'merged');
  const hidden={ repoId:'876', pr:44, sha:'i-am-private', alias:'secret-shop', disclosure:'org-private', approved:true };
  const baseline=publicWorkspaceBrief(input([member],[valid]));
  const mixed=publicWorkspaceBrief(input([hidden,member,{...sibling,approved:false}],[
     receipt(member,'merged',{disclosure:'org-private',status:'failed'}),
     receipt(member,'published',{disclosure:'org-private'}),
     {...hidden,payload:'private-only'}, valid,
  ]));
  assert.deepEqual(mixed,baseline);
  assert.doesNotMatch(JSON.stringify(mixed),/secret|876|private|aaaaaaaa|workspace|browse/);
  assert.deepEqual(Object.keys(mixed.rows[0]), ['component','evidence','outcome']);
});

test('duplicate deliveries and input order are idempotent, matching PR/SHA across repos still stays isolated', () => {
  const merge=receipt(member,'merged');
  const failed=receipt(sibling,'published',{status:'failed'});
  const first=publicWorkspaceBrief(input([member,sibling],[merge,failed]));
  assert.deepEqual(first,publicWorkspaceBrief(input([sibling,member,member],[failed,merge,merge,{...merge,deliveryId:'duplicate'}])));
  assert.equal(first.rows[0].outcome,'merged-publication-unconfirmed');
  assert.equal(first.rows[1].outcome,'hold-observed-failure');
});

test('local and mock checks stay separately visible but never count as hosted proof', () => {
  const publish=receipt(member,'published');
  const first=publicWorkspaceBrief(input([member],[publish,receipt(member,'mockCheck'),receipt(member,'localCheck')])).rows[0];
  assert.equal(first.outcome,'published-hosted-journey-unconfirmed');
  assert.equal(first.evidence.hosted,'unknown');
  assert.equal(first.evidence.local,'confirmed');
  assert.equal(first.evidence.mock,'confirmed');
  assert.equal(publicWorkspaceBrief(input([member],[publish,receipt(member,'hostedCheck')])).rows[0].outcome,'public-journey-confirmed');
});

test('wrong revision, PR, audience, surface, mode, or claim kind cannot release a held row', () => {
  const invalid = [
    {sha:'b'.repeat(40)}, {pr:8}, {audience:'owner',cohort:'staff'}, {surface:'other'},
    {mode:'mock'}, {kind:'deployment'}, {environment:'local'}, {workspace:'other'}, {release:'other'}, {verified:false},
  ].map(fields=>receipt(member,'hostedCheck',fields));
  const row=publicWorkspaceBrief(input([member],[...invalid,receipt(member,'published')])).rows[0];
  assert.equal(row.outcome,'published-hosted-journey-unconfirmed');
  assert.equal(row.evidence.hosted,'unknown');
});

test('contradictory on-scope proof holds output regardless of evidence ordering', () => {
  const proof=[receipt(member,'published'),receipt(member,'hostedCheck'),receipt(member,'hostedCheck',{status:'failed'})];
  assert.equal(publicWorkspaceBrief(input([member],proof)).rows[0].outcome,'hold-conflict');
  assert.deepEqual(publicWorkspaceBrief(input([member],proof)),publicWorkspaceBrief(input([member],proof.reverse())));
});

test('missing grant, unknown-only scope and ambiguous public alias fail closed without echo',()=> {
  const unauthorized={...input([member],[]),authorized:false};
  assert.deepEqual(publicWorkspaceBrief(unauthorized).rows,[]);
  assert.deepEqual(publicWorkspaceBrief(input([{...member,disclosure:'unknown'}],[])).rows,[]);
  const ambiguous=publicWorkspaceBrief(input([member,{...sibling,alias:member.alias}],[]));
  assert.deepEqual(ambiguous.rows,[]);
  assert.equal(ambiguous.verdict,'hold');
  assert.equal(ambiguous.providerCalls,0);
  assert.equal(ambiguous.publishAction,false);
});
