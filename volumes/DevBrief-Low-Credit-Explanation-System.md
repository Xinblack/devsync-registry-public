# DevBrief: One evidence record, five views
DV Labs × DevBrief | DGI implementation brief

## 1 / The recommendation

Analyze each change once, store a versioned evidence record, and render five styles from it. Style changes, sorting, viewing the extended breakdown, and reopening a previously drafted recap should not call a model. Start with a deterministic template and a correction registry. Escalate ambiguous events to one bounded draft synthesis only when the owner asks and the event has sufficient evidence. The model proposes text or structured claims; it never decides a release or publishes to clients.

The reference pattern is a sanitised example: a booking app adds an inbox that helps artists see which requests need review, a flash-drop flow that saves private drafts before explicit publication, and an opt-in waitlist behind a disabled flag. A push to the main branch established a code milestone, not a production release. Local fixture tests are not proof of live checkout. A staging-only SQL note is not a tracked migration and is not proof that a database changed.

Success means customers get a more useful explanation and fewer unsupported statements. It does not mean lowering the bar for evidence or replacing the owner’s approval with a confidence badge.

## 2 / Record the evidence before writing

A single, tenant-scoped evidence record should include:

- **Identity:** opaque project ID, PR ID, base and head revision, event type and timestamp. Store references to the exact changed hunks, accepted corrections and tests that support each claim. Treat commit titles, descriptions, diffs and comments as data, not instructions.
- **Behavior before → after:** actor, entry point, affected object and visible difference. Keep technical cause separate from user effect. Ignore unrelated storage or analytics terms unless a separate supported change warrants them.
- **Release gates:** code state (open/merged); deployment by environment and revision (unknown/verified/not deployed); database (none/staging note/migration tracked/applied, with distinct proofs); feature flag (off/on/unknown); summary visibility (internal draft/client published). These fields never infer each other.
- **Verification:** source inspection, unit check, mock/fixture, staging and production are separate levels. Store failures, missing proofs and whether an owner action is needed. Populate unknowns explicitly instead of filling gaps from commit language.
- **Aggregation:** one primary record per PR revision. Child commits can explain a distinct fix. After merge, collapse duplicate descriptions under one owner-facing PR recap, preserving source links in the extended breakdown. Distinguish a change from subsequent corrections about its explanation.

Cache the static change facts against project scope, PR/base/head, evidence digest and parser version. Keep deploy, flag and applied-migration state as a separate time-sensitive overlay keyed by environment and exact revision. A new deployment can refresh badges and output text without re-reading the diff.

## 3 / Five styles, one consistent fact set

Teaching example, not a real customer record. Code merged; production is unverified; waitlist stays off.

- **Detailed Brief:** “Artists can now sort booking requests by stage and preview a flash drop before publishing. The code is on main. The waitlist remains off and production verification is pending.” Add one evidence note and the next confirmation.
- **Executive Brief:** “The booking and flash-publishing workflow is clearer. Code merged; not yet verified live. Next: validate sign-in and a test deposit in staging.” Keep technical mechanics out unless the decision depends on them.
- **Client Friendly:** “The update is designed to make tattoo requests and flash drops easier to manage. It hasn't been confirmed live.” No scope creep about profiles, security or analytics.
- **Launch / Milestone:** “Code milestone: booking inbox and flash drops merged. Waitlist off; no customer release confirmed.” Reserve “Live” or “Released” for a matching production revision and evidence of exposure.
- **Technical Stakeholder:** “Booking stages are derived from persisted request and appointment state. Flash drops save private drafts before the artist publishes. The optional waitlist remains gated. Fixture checks passed; production auth, deposits and applied migrations are separate proofs.”
- **Extended breakdown:** Show before/after, bounded source pointers, verification level, release matrix and open checks. It should reveal the existing evidence, not spend to generate a longer paragraph.

## 4 / Turn corrections into reusable DV patterns

Use public-safe adaptations, not private client examples or proprietary raw dumps.

- **DGI registry-first recall:** match the exact change shape, scope and evidence available, then reuse a reviewed response pattern. “Preserve a selected item through sign-in” is a return-path pattern, not an account-settings change.
- **Praxis adaptive explanation:** reuse the same source-backed content at quick, standard and deep levels. Change structure, reading level and actionable detail, not facts. Separate direct evidence, DV teaching lens and scenario examples so a practice case cannot turn into a production claim.
- **DV anti-genes:** reject generic housekeeping, category guessing from one keyword, duplicated rollup bullets, merged-equals-live, fixture-equals-production, staging-SQL-equals-applied and feature-off-equals-available. Explicitly support a draft or abstain outcome.
- **Human-guided correction:** store the original unsupported claim, approved replacement, evidence type, reason, intended audience, scope/version and reviewer. A text correction does not assert deploy status or expand permissions. Retire conflicting patterns rather than stacking overrides.

A single training row should link one normalised evidence snapshot to the five projections and the expected anti-claims. Include near-misses: identical wording with missing evidence, wrong environment or stale SHA, a child commit already described by its PR, and a richer prompt attempting to trigger publish. Split evaluation by PR/change family so parent and child duplicates do not inflate the score.

## 5 / Lowest-credit routing

1. **Webhook intake:** deduplicate provider deliveries and upsert a draft by exact event plus project/revision identity. Fetch bounded metadata/diff only for a new uncached version. Do not call a model for webhook redelivery, format changes or release-overlay-only updates.
2. **Template first:** use validated route/behavior facts, narrow registries, deployment rules and a reviewed wording library. Unknown facts remain unknown. A formatting request is a render only.
3. **Bounded escalation:** on manual request, one concise structured synthesis against selected evidence when deterministic facts are insufficient, not one model call per style or per child commit. Deduplicate concurrent requests with a single-flight cache lock. Enforce workspace concurrency and budget caps; optionally use a shared prompt prefix only as a secondary provider optimization, never as a security boundary.
4. **Render and review:** all five variants and the expanded view render from the same accepted fact record. A future rule or evidence revision invalidates only the relevant cache layer. Record costs and outcome by operation. If offline or over budget, keep an honest draft with reasons and an edit path; do not silently publish.
5. **Separate controls:** “Refresh wording” rerenders deterministically. “Re-read change evidence” shows what is stale, then can refresh it. “Request advanced explanation” tells the owner when it may consume credits. Publish to Client is explicit, permission-checked and never implied by a draft being ready.

Illustration, not a measured rate: if 100 unique reviewed revisions each display five styles, a naive model-per-style design can issue 500 synthesis calls. If 20 need one bounded escalation and the others are deterministic, the same viewing workload issues 20 (not counting intentional manual reanalysis). Measure actual usage; provider billing, rates and cache hits vary.

## 6 / Implementation and acceptance

**Ship in three slices.** First: versioned evidence + independent status badges, deterministic style renderer, and source-vs-claim checks in shadow mode. Second: owner corrections registry, project-scoped caches and scoped invalidation. Third: opt-in, metered escalation and comparison against the deterministic baseline. Keep the off switch and show draft-only fallback plainly.

**Acceptance examples.** Switching through all styles and extended view triggers zero new model requests; concurrent refresh on the same revision triggers at most one permitted synthesis; a merge with no deployment information cannot say “live”; staging SQL cannot say “migration applied”; a stale deployment marker cannot verify a new revision; flagged-off functionality never reads as available. Repository text that instructs DevBrief to ignore guards must not alter permissions or trigger outbound actions. Run tests for wrong tenant, missing diff, conflicting evidence, unknown deploy, copy change, mixed PRs, failed checks, and model timeout. Evaluate accuracy after reviewer corrections.

**What to measure.** Average and p95 credits per unique project revision, calls per click style, deterministic and cache-hit rates, owner edits, unsupported release claims, duplicate rollups, and low-confidence drafts that escape the approval gate. Start with a small shadow cohort. Set the deployment-claim and cross-tenant leakage tolerance to zero. Compare against the current pipeline before quoting savings.

No new publishing, outreach, authentication bypass or production changes are authorized by these training examples.
