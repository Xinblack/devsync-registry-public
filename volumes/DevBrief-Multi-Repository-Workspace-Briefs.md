# DevBrief Workspace Briefs

**Implementation proposal · synthetic reference only · no app, connector, billing, or production changes**

A workspace organizes related GitHub repositories around a client-visible initiative, not just a feed of commits. Start with a one-screen answer to “What changed, what can I try, and what is still unverified?” Expand to the repo timelines and evidence a viewer is allowed to see.

## Start here: connect three repositories

1. A workspace owner creates a private workspace and chooses the actual GitHub organization/account and client audience. Record a workspace identifier, named owners, allowed audience roles, retention, and default recap style.
2. Create or configure a GitHub App with **read-only Contents, Pull requests, Issues and Deployments**, plus repository Metadata. Confirm exact grants against GitHub's endpoint requirements. Subscribe to only necessary events: initial pilot uses pull request, push, deployment status, and installation/repository access changes. Ingest cross-repo issue links from the PR or current issue records; an optional Issues webhook improves freshness if needed. No PR, issue, repository or deployment writes.
3. Install on **Only select repositories**, starting with a web app, API, and migration repo. Verify the acting workspace owner and installation mapping server-side; require an owner to review the detected repository names and approve the workspace allowlist. Do not infer membership or an audience authorization from a link, an email domain, or the GitHub installation. Verify provider permission for each operation.
4. Use short-lived installation credentials server-side; limit the token to approved repositories and required read scopes. Store credentials outside application/client logs; persist only connector references, immutable repository IDs and private evidence. On installation removal or repository permission loss, suspend ingest, revoke outstanding views where applicable, invalidate derived views, and follow the workspace retention policy. Reconcile on disconnect, permission changes and reconnect.
5. Configure HTTPS webhook delivery. Verify the signature on raw bytes; enqueue after dedupe using the delivery ID; recheck the installation, workspace and immutable repository ID before fetching. Pin and persist the base/head revisions. Treat all external text as data; never execute PR content or use it as an instruction. Reconcile failed deliveries with rate-limited, incremental polling and never silently hide gaps.
6. Run a private backfill for a small, agreed date range. Import one initiative manually, then exercise one explicit linked issue that your pilot policy allows. Compare GitHub activity to DevBrief, verify clients see only intended repositories and outcome facts, and keep share/publish off until sign-off.

GitHub references: [Installing a GitHub App](https://docs.github.com/en/apps/using-github-apps/installing-your-own-github-app), [installation access tokens](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-an-installation-access-token-for-a-github-app), [webhook validation](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries), [deployment records](https://docs.github.com/en/rest/deployments/deployments).

## Reference data model

| Record | Scope and required fields |
| --- | --- |
| Workspace and grants | Workspace ID, members/roles, per-repo and audience grant, ACL generation, retention, template and policy revisions |
| Repository | Workspace ID + immutable GitHub repo ID, installation reference, default branch, display alias, lifecycle, last reconciliation watermark |
| Delivery and change | Delivery ID/signature verdict, repo ID, verified PR number or push SHA, base/head and merge SHAs, timestamps, normalized intent tags; several delivery rows can map to one immutable change key |
| Initiative / link decision | Workspace-scoped ID, visible title, accepted change keys, link method and evidence, reviewer/time and append-only corrections |
| Release receipt | Workspace/repo/change keys, exact deployed revision, environment, outcome evidence type, provenance and observed time; optional redaction |
| Explanation receipt | ACL/audience fingerprint, scoped fact digest and revisions, policy/registry/template versions, four rule ballots, status, approval digest and timestamp |

Apply workspace scope to all reads and writes, including joins, search, jobs and caches. Deduplicate one verified PR and its merge push into one change using GitHub metadata and the immutable repository identity; preserve both event rows. A deployment of a later commit does not prove an earlier change unless its ancestry is verified and policy allows a receipt explicitly scoped to the target revision. A tracked migration, a database receipt and a successfully completed customer journey are different evidence. Model them separately.

## Correlation rules

1. **Reviewed match:** a maintainer-approved initiative association, append-only, attributed and source-bound. Explicitly rejected decisions prevent repeated suggestions until evidence changes.
2. **Automatic strong match:** an exact verified workspace issue, approved cross-repo reference or structured initiative ID from an allowlisted system. Resolve the target under the same workspace and access policy. A label-looking string from an untrusted PR is not an approved ID.
3. **Review suggestion only:** matching time windows, similar words and comparable files can suggest a connection but cannot promote it. Store reason codes, not fabricated confidence. No match, disagreement between strong links or stale identity leaves the change ungrouped for review.
4. **Scoped rendering:** filter repos, evidence, link targets and initiative fields to the authorized audience **before** counting, grouping or rendering. Public/externally shareable drafts are separate approved exports. A hidden repo must not leak through title, dependency hint, counts, identifiers, cached output, notification, or timing copy. If permitted evidence cannot prove an initiative outcome, say “End-to-end verification is not shown here,” not “there is one hidden blocker.”

## Design and behavior

- **Client Brief:** default. A short recap, clear environment statement, actionable next step, no raw SHAs or irrelevant PR titles. “Show details” expands visible evidence only.
- **Owner Review:** initiative status and what can be previewed, open evidence questions, private approval receipt, compare correction and regeneration.
- **Developer Trail:** repository timelines, exact revisions and evidence links permitted to the reviewer, source and correlation reason, duplicate event handling and correction history.
- Shared template grammar and clear text badges: **GitHub merged**, **Staging verified**, **Production unverified**, **Draft**, **Held for review**. Keep keyboard navigation and reduced motion; don't use color alone. On phones show one column with the customer-impact line first. No leaking hidden metadata in HTML, downloads or client-side state.
- Each view is a renderer over the exact same audience-scoped fact record. Style switching never calls a model, changes approval or rewrites a prior published artifact. If audience, evidence, permissions or revision changes, invalidate prior approvals and rebuild a private draft.

## From fact to private draft: zero calls by default

1. Normalize and check references at a held revision. Find reviewed DGI patterns for the evidence you actually have. Invalidate only affected workspace views on changed facts; recompute their exact revision-scoped digest.
2. Render deterministically using the relevant audience template. Cache on workspace ID, scoped repo/changes and release receipts, evidence digest, audience authorization fingerprint/ACL generation, locale, and policy/registry/renderer revision. Recheck ACL on every cache read. Ingest and cache costs still exist even when model usage is zero.
3. Run the [GitHub-native deterministic council](../council/github-native-deterministic-council.md): **Evidence** checks dedupe and source completeness; **Impact** checks user-facing claims; **Release & Privacy** checks actual environment/revision and audience isolation; **Clarity** rejects ambiguity and orphaned identifiers. Hard fail or missing required proof holds the explanation. Votes are deterministic rule results, not human approvals or market confidence.
4. If a workspace explicitly opts into a rewrite, budget one redacted wording request per unique scoped brief with a timeout. Do not send source records or identifiers outside the approved scope. Wording can neither resolve grouping nor promote release state nor publish. When no evidence supports a claim, ask for the evidence.
5. An authorized approver reviews and signs the intended audience/export and exact content/fact digests. A separate action publishes or sends. Default pilot never sends anything automatically.

## Fictional reference and acceptance

The [synthetic fixture](../fixtures/workspace-booking-brief.json) represents **Customers can book from a profile**. All identifiers, repositories and revisions are made up.

| Repository | Source | What can be said |
| --- | --- | --- |
| Web app | Merged PR + successful exact-revision staging receipt | Booking screen can be reviewed on staging |
| Booking API | Merged PR, deployment result missing | Changes merged; deployment has not been verified |
| Database | Migration tracked, no application receipt | Migration prepared; application not verified |

An authorized owner may see all three rows. The sample client can see only Web app: **“The booking screen is ready to review on staging. End-to-end booking has not been verified.”** That statement is identical if the two non-visible repos did not exist. An exact production deployment does not alone prove end-to-end booking.

Run `node --test tests/check-workspace-booking-brief.mjs`. It verifies only the synthetic scope, duplicate delivery coalescing, strong versus weak links, exact receipt matching and deterministic wording. It is not a product/migration/security integration test.

Before enabling any real workspace: prove installation mapping, revoked grants including cached pages, contradictory links, retry/reconciliation, multi-tenant isolation, hidden-repo invariance, correct promotion and rollback, no customer delivery without approval, and no unverified live/feature claims. Start fixture-only, then replay a small approved internal history, then run one private pilot. Measure source coverage, grouping corrections, approval time, cached rerenders and model calls per accepted brief. Roll back with a workspace feature flag and purge derived caches while retaining access-controlled audit history. Hard go-live gates: **zero default model calls, zero hidden-repo leaks, zero unsupported release claims.**
