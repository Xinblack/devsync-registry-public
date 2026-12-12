# DGI Volume 10: Lean Operations and Adaptive Learning

**Public reference, not a deployed workflow.** Fourteen fictional scenarios, five audience views each, and one offline routing contract. This volume covers how to keep explanations useful as evidence changes without paying for every rewrite. It does not contain private material, real usage or costs, or release approvals.

## First principles

- **Reuse prose, not authority.** An approved phrasing template is reusable; its supporting evidence, audience access, scope and release status are not. Re-evaluate policy on each request, before cache lookup or provider dispatch.
- **No automatic promotion.** Corrections are inputs to a reviewed learning loop, never direct production training. A generated comparison is not an authenticated council vote.
- **No upgrade by implication.** “A correction was reviewed,” “a draft is ready for review” and “a release is verified” are different states. Never advance the release state from explanation traffic or a council result.
- **Default to offline.** When evidence exists and a rule is known, render it deterministically. When evidence is missing or contradictory, return a private hold and exact next action. An optional rewrite cannot manufacture authority, resolve contradictions or downgrade a mandatory check.

## Proposed cache contract

Use a versioned canonical encoding, not string concatenation. Key rendered drafts by tenant/workspace boundary, authorized visibility partition (principal by default; shared only if equivalence is guaranteed), repository plus immutable revision, subject, environment, digest of authorized normalized facts and receipt status, audience, locale, output mode, renderer version and policy version. Use internal IDs/hashes only; never put access tokens or customer text in cache identifiers or logs. Sort unordered fact sets before hashing, keep semantic sequences ordered, and reject invalid or incomplete packets instead of letting empty values collapse to a shared key. Cache keys and expiry are not permission checks.

A new revision, evidence withdrawal or contradiction, permission change, rubric/policy change, renderer change or an approved correction can invalidate reuse. For permission changes, fail closed on the next read without waiting for eventual purge. For corrections, emit a supersedes link, evict or tombstone affected drafts and keep the old review record restricted. A fresh cache entry with a stale receipt still cannot justify a present-tense claim. Use a short-lived negative cache only for demonstrably transient lookup failures within identical scope; do not cache an authorization refusal as a shared artifact.

## Receipt and council gates

Intake authenticates the evidence source and normalizes status before the reference router sees it. The existing demo router only checks the normalized packet; it cannot independently verify a job, role membership or signature. Expiration, policy/fact version drift, supersession and authorization are upstream checks. At decision time, bind eligible ballots to immutable head, evidence digest, policy version and review purpose. Count one eligible identity per role assignment under a documented policy, deduplicate retries, and invalidate stale ballots rather than editing receipts. A mandatory safety, privacy or evidence veto blocks the result regardless of advisory votes. A tie, missing required vote or contradictory receipt stays held. Log rule identity and reason rather than fake confidence percentages.

## Bounded optional assist

Reserve a reviewed per-workspace allowance before dispatch and count retries as attempts; use an idempotency key to prevent double scheduling for the same authorized packet. Default caps are zero unless an authorized rollout sets explicit call, token, time and spend ceilings. Only dispatch a minimized, redacted fact projection for a draft already eligible offline; provider failure, budget exhaustion or claim drift returns the offline result. If the optional assist cannot be mechanically checked against the approved facts and qualifiers, do not replace the offline text. Keep timeouts, partial responses and unknown usage visible for reconciliation without claiming they cost nothing.

## Correction and release loop

1. Classify feedback as wording preference, factual correction, scope/policy defect or upstream evidence defect. Separate new evidence from editorial edits.
2. Preserve the previous version and reason privately. For factual conflicts, hold the affected drafts until a verified packet resolves the conflict.
3. Reproduce with a synthetic positive example, an undermining negative case and all audience styles. Test permission loss and new-revision behavior where applicable.
4. Run candidate rules in shadow with no publication, permission or billing actions. Compare fact preservation and hold reason, not just how many drafts get through.
5. After authorized review, version templates, policy and receipts separately. Recheck production behavior on an isolated approved path; if a regression appears, roll the active pointer back and retain both decision trails.

## What to measure

| Measure | Exact definition | Do not conflate |
| --- | --- | --- |
| Offline coverage | eligible requests served offline / eligible requests in the same window | cache hit or user acceptance |
| Verified cost per accepted draft | settled, attributed provider charge after documented credits / distinct approved drafts in the matched cohort | model list-price estimate or delivered value |
| Incomplete charges | attempted dispatches without final usage/invoice attribution, separate from reconciled spend | zero cost |
| Cache reuse | authorized hit / eligible lookup, stratified by scope and version | total requests or skipped authorization |
| Latency p50/p95 | measured end-to-end time including fallbacks, reported separately for warm, cold and assist buckets | local-only render or service-level guarantee |
| Correction rate | distinct overridden drafts / distinct reviewed drafts by template version | percentage of all generated drafts |

Count attempts separately from logical requests and settled invoice lines. Record currency, coverage window, unit/rate version, request ID, measured usage, credit/rebate treatment and unmatched lines in a restricted ledger. Use integer minor units when available; hold exact claims until lines reconcile rather than silently rounding mixed currencies. A fictional settled sample of 120 minor units spread across 30 approved drafts is 4 minor units per approved draft; unallocated fees and open usage must be reported separately. Freeze the workload and comparison dimensions before testing; never claim savings from a provider-free fixture run.

## Run the reference checks

From the repository root: `node --test tests/check-dgi-2026-010.mjs`. The fixtures assert private holds, exact scope, conflicting/reordered receipts, partial evidence, five unique views per scenario and zero provider calls/publication. They do not test production authority, a provider, real spend or the proposed cache/council implementation.

### `cache-key-policy-bump`

- **Before (hold):** The old draft is still safe to reuse.
- **Boundary:** Policy changed, not the product.
- **Required receipts (sandbox):** `policy-diff`, `cache-miss-replay`
- **Owner:** The draft was rebuilt under the new rules.
- **Client:** We reviewed this wording under updated rules. The underlying change is the same.
- **Developer:** A policy-version change produced a new key and missed the prior entry.
- **Executive:** Policy refresh invalidated reuse without recording a product release.
- **Changelog:** Rebuild drafts when explanation policy changes.
- **Next:** Review the newly rendered draft.

### `role-downgrade-cache-denial`

- **Before (hold):** A saved draft is still available to former reviewers.
- **Boundary:** Revalidate access before any cache read.
- **Required receipts (sandbox):** `role-downgrade-receipt`, `warm-cache-denial-replay`
- **Owner:** The old draft is no longer available to that role.
- **Client:** Access to this saved draft now reflects the current role.
- **Developer:** The reduced-role request was denied even with a warm cache entry.
- **Executive:** Role changes took precedence over cached output in the check.
- **Changelog:** Check current access before returning saved drafts.
- **Next:** Repeat with distinct users in staging.

### `head-change-receipt-stale`

- **Before (hold):** Earlier checks verify the current revision.
- **Boundary:** A passed check applies only to its revision.
- **Required receipts (staging):** `replacement-head-receipt`, `stale-receipt-rejection-replay`
- **Owner:** The latest revision needs its own check.
- **Client:** We haven’t verified this version yet; the earlier check covered a different one.
- **Developer:** The adapter excluded the old-head receipt from the replacement-head packet.
- **Executive:** The new revision has not inherited earlier verification.
- **Changelog:** Hold current claims backed only by old revision evidence.
- **Next:** Collect evidence for the current revision.

### `provider-outage-no-charge-path`

- **Before (hold):** An assist provider outage stopped every draft.
- **Boundary:** Offline render does not imply assist is healthy.
- **Required receipts (sandbox):** `provider-outage-receipt`, `offline-call-trace`
- **Owner:** The standard draft still worked while the optional service was unavailable.
- **Client:** You can still read the standard explanation; assisted editing wasn’t available.
- **Developer:** The replay returned a deterministic draft during the outage with zero provider calls.
- **Executive:** The standard route remained available independently of the optional provider.
- **Changelog:** Keep standard drafts available during optional provider outages.
- **Next:** Check outage behavior on every supported view.

### `correction-not-new-deploy`

- **Before (hold):** We shipped a product fix when we edited the summary.
- **Boundary:** Editorial correction is not deployment.
- **Required receipts (staging):** `correction-review-receipt`, `unchanged-release-revision`
- **Owner:** We corrected the explanation, not the app.
- **Client:** We updated the description to match what was already released.
- **Developer:** The replacement wording references the same verified release revision.
- **Executive:** Reporting accuracy improved; no new deployment is evidenced.
- **Changelog:** Correct release wording without marking a new deployment.
- **Next:** Record the superseded draft and correction reason.

### `correction-source-hold`

- **Before (hold):** The newest comment resolves the discrepancy.
- **Boundary:** Recency does not establish authority.
- **Required receipts (sandbox):** `source-contradiction-receipt`, `private-hold-review`
- **Owner:** Two records disagree, so the claim stays on hold.
- **Client:** We’re checking conflicting records before we share an answer.
- **Developer:** The reviewed contradiction triggered a hold; no first-or-latest-wins rule ran.
- **Executive:** A conflicting claim was withheld despite available draft text.
- **Changelog:** Hold explanations when source records disagree.
- **Next:** Ask the evidence owner to resolve the disagreement.

### `council-hard-veto`

- **Before (hold):** A majority cleared the summary to publish.
- **Boundary:** Required gates outrank advisory votes.
- **Required receipts (sandbox):** `required-ballot-veto`, `majority-ready-replay`
- **Owner:** Most checks agreed, but a mandatory check blocked the draft.
- **Client:** The update is still under review because one required check did not pass.
- **Developer:** A required veto held the result despite a ready advisory majority.
- **Executive:** The mandatory control took priority over the advisory count.
- **Changelog:** Keep mandatory council vetoes ahead of the tally.
- **Next:** Resolve the veto and replay against the same packet.

### `council-duplicate-ballot`

- **Before (hold):** Two repeat votes add two approvals.
- **Boundary:** Count each eligible identity once.
- **Required receipts (sandbox):** `ballot-identity-receipt`, `duplicate-tally-replay`
- **Owner:** A repeated vote didn’t change the decision.
- **Client:** Re-submitting the same review didn’t add another approval.
- **Developer:** A replay of the same eligible ballot identity counted once.
- **Executive:** Repeated delivery did not inflate the review count.
- **Changelog:** Deduplicate council ballots before tallying.
- **Next:** Check that changed ballots follow the explicit replacement policy.

### `assist-budget-cap`

- **Before (hold):** Premium wording was generated past the assist limit.
- **Boundary:** Budget exhaustion does not block safe defaults.
- **Required receipts (sandbox):** `attempt-budget-receipt`, `denied-provider-trace`
- **Owner:** The limit was reached, so we kept the standard explanation.
- **Client:** The standard text is available; no extra assist was attempted.
- **Developer:** The budget reservation failed before dispatch and the eligible offline route rendered.
- **Executive:** Spend stayed within the configured limit in the replay.
- **Changelog:** Return the standard draft when assist allowance is exhausted.
- **Next:** Review the budget before approving additional assist.

### `assist-fact-drift-block`

- **Before (hold):** The assisted wording is verified because the prompt had evidence.
- **Boundary:** Assist cannot add or upgrade claims.
- **Required receipts (sandbox):** `approved-fact-digest`, `assist-rejection-trace`
- **Owner:** The optional rewrite added a claim we couldn’t verify, so we kept the standard version.
- **Client:** You’re seeing the version supported by the records, not the rejected rewrite.
- **Developer:** The assist candidate changed a fact state and failed post-render validation.
- **Executive:** A wording suggestion did not alter the evidence or release decision.
- **Changelog:** Reject assisted wording that changes the approved facts.
- **Next:** Inspect the rejected suggestion privately and retain the original.

### `cost-usage-reconciliation`

- **Before (hold):** The token estimate proves the exact charge.
- **Boundary:** Exact cost requires settled usage and matching invoice data.
- **Required receipts (sandbox):** `provider-usage-receipt`, `priced-ledger-reconciliation`
- **Owner:** The measured usage now matches the billing record for this sample.
- **Client:** We checked the actual recorded charge rather than relying on an estimate.
- **Developer:** Provider request usage and the currency-specific billing line reconciled for the sample.
- **Executive:** The charge is verified for the measured sample only.
- **Changelog:** Reconcile recorded usage to settled billing before reporting exact cost.
- **Next:** Track unallocated credits separately.

### `latency-cache-cohort-split`

- **Before (hold):** Cached latency proves the whole experience got faster.
- **Boundary:** Do not compare cache hits with uncached baselines.
- **Required receipts (sandbox):** `cohort-dimensions-receipt`, `matched-latency-replay`
- **Owner:** Cached and uncached runs are reported separately.
- **Client:** The displayed speed result applies to the tested cache group only.
- **Developer:** The replay stratified latency by cache outcome, route and fixture mix.
- **Executive:** The measured latency gain is scoped to the matched group, not all traffic.
- **Changelog:** Separate cache-hit and cold-path response times in reports.
- **Next:** Compare like-for-like p50 and p95 under the same workload.

### `candidate-rule-shadow-only`

- **Before (hold):** A corrected draft immediately trained production.
- **Boundary:** A shadow trial does not activate a rule.
- **Required receipts (sandbox):** `synthetic-correction-fixture`, `shadow-comparison-receipt`
- **Owner:** We tested a proposed rule without changing live explanations.
- **Client:** We’re comparing a new wording rule privately before any rollout.
- **Developer:** The candidate rule ran against the frozen fixture set in shadow only.
- **Executive:** Learning is in evaluation; production behavior did not change.
- **Changelog:** Test proposed explanation rules in shadow mode.
- **Next:** Request a versioned review after negative examples pass.

### `rollback-rule-version-draft`

- **Before (hold):** We restored earlier explanations and erased the failed rollout.
- **Boundary:** Rollback changes the pointer, not the audit history.
- **Required receipts (staging):** `active-pointer-rollback-receipt`, `prior-output-replay`
- **Owner:** The previous wording rules are active again; the change history remains.
- **Client:** New explanations use the previous approved wording rules.
- **Developer:** The pinned pointer returned to the previous version and reproduced its reference output.
- **Executive:** Rollback recovered expected output without rewriting historical receipts.
- **Changelog:** Restore the approved explanation rules and retain audit receipts.
- **Next:** Confirm the active version and review affected saved drafts.
