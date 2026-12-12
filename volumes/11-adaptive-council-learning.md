# DGI Volume 11 · Adaptive Council Learning

**Reference design, not live app behavior. Eight synthetic cases × five views = 40 candidate explanations.** This volume extends the [deterministic council](../council/github-native-deterministic-council.md) and the [08–10 operator's guide](DGI-08-10-Practical-Guide.md). Volume 10 explains efficient operations; Volume 11 specifies which approved feedback can become a better rule, when that rule can be used, and how to reverse it.

## Learn from decisions, not from collecting more private text

Keep three things separate: **evidence** (what happened), **feedback** (what an authorized reviewer wanted to change), and **policy** (what future summaries may safely say). A correction is an observation, not a policy instruction. Approval of one output is not approval to train on it, share it with another audience, or apply it as a default.

- Read the narrowest authorized correction projection. Prefer intent, reason code, exact evidence pointer and outcome boundary over raw diffs, full client briefs, transcripts or personally identifiable details.
- Classify a correction before generalizing: wording, factual boundary, release proof, audience boundary, or correlation. Wording fixes can be tested as templates; changes to evidence, scope, payments, or access cannot weaken mandatory production rules.
- Learning starts tenant-private. A partner's approval is not authorization to share its evidence. Cross-tenant reuse requires a separate permissioned, sanitized, reviewed public pattern; do not retrieve the original private examples at runtime.
- Keep user-facing language honest: **“Draft adapted from approved workspace feedback”** is different from **“Rule promoted”** or **“Feature released.”**

## Private data model (logical contract, not a migration)

| Record | Minimum useful fields | Boundary |
| --- | --- | --- |
| Correction event | tenant, explicit work scope, audience, intent, original digest, proposed correction digest, reason, source-group identity, review state, retention class | Append corrections; don't rewrite history. Restricted content stays behind the original access policy. |
| Evidence receipt | tenant, repo, subject, exact revision, environment, kind, verified status, authority, digest and supersession | Receipt verification happens upstream. An apparent duplicate can never increase support. |
| Candidate rule | tenant, audience scope, intent, version, proposed text or rule digest, pinned policy/bundle, named evidence references | Initially private. No model or submitter can make it active. |
| Shadow comparison | candidate version, baseline version, fixture ID, partition, safety verdict, edit count, runtime/cost evidence | Keep cases from the same source group in one partition to prevent train/test leakage. |
| Review decision | eligible reviewer, candidate/version digest, policy/version digest, checks, vetoes, vote, time | Deduplicate ballots by reviewer. A changed digest invalidates approval; majority cannot override a required hold. |
| Active bundle and rollback event | tenant, audience, active version, previous approved version, cache epoch, actor, reason | One authorized compare-and-swap transaction must verify the current pin and advance the epoch. Keep an append-only audit record. |

For production database design, put tenant and applicable scope in query keys and joins; enforce permissions server-side before retrieval. Never trust a client-supplied tenant, role, verified flag, or receipt digest. Filter before rendering, caching, or counting. A sanitized fixture is not a database policy or security proof.

## Lifecycle and why it stays cheap

**Observe → dedupe → classify → draft privately → shadow → approve → promote → monitor or roll back.**

1. **Observe.** Generate a reason code from the reviewed difference and reconcile it to relevant evidence. Resolve contradictions at the source; do not pay a model to explain them away. Negative outcomes (holds, rejected drafts, privacy stops) are useful learning examples.
2. **Deduplicate independent support.** Import retries, copy-pasted tickets, same-initiative cloned PRs and duplicate votes count once. As a reference starting point, require multiple independent support groups, at least one held-out case, and boundary negatives. A larger random sample is not a substitute for a privacy, stale-revision, or conflicting-evidence negative.
3. **Shadow safely.** Pin the current bundle and compare on the same packets. Block on any new privacy leak, unsupported claim, or authorized audience widening. Separately report useful improvements such as fewer reviewer edits or more accurate holds with an explicit denominator.
4. **Gate promotion.** Require an explicit authorized review for the tenant, audience, rule digest and version under the pinned policy. Do not upgrade typed fixture booleans into identity proof. No most-recent or most-votes tie-break may bypass unavailable evidence. The promotion guard returns eligibility; only the host can apply it in a transaction.
5. **Monitor and roll back.** Use logged accepted-brief counts, corrections, holds, cache misses, and model attempts to decide whether the rule helps. Rollback returns to a previous approved compatible version, advances the cache epoch and supersedes affected unapproved drafts. Never revoke a real deployment, undo a payment, or rewrite prior customer receipts because wording changed.

The default path uses **zero model calls**. It can reuse a cached vetted rendering, derive another audience-safe view deterministically, or return a precise hold. Optional redacted rewriting remains separate and cannot change facts, scope, approvals, or publishing. Log actual provider usage before making any spend claim.

## Try the fiction, not a live account

Run `node scripts/preview-dgi.mjs 11 --list` to find a case, then `node scripts/preview-dgi.mjs 11 learning-correction-conflict-veto all conflict` to see an evidence hold. The preview reads only bundled synthetic fixtures. The following candidate explanations share the same two verified receipt types for each scenario; the deliberately wrong before line should never be emitted. After removing or changing a required receipt, keep the update private and ask for the supplied next check.

### learning-duplicate-feedback-is-one-source

Receipts: `correctionDedupeObserved + candidateHeldForIndependentProof`.

- **Before (hold):** Five copies of the correction prove the rule works.
- **Claim boundary:** Repeated imports of one event do not add independent support.
- **Next check:** Test a separately scoped support case not derived from the same issue, fixture or source group.
- **Owner:** The council logged the correction once and is waiting for an independent example.
- **Client:** The draft wording was corrected; no new default has been adopted.
- **Developer:** Duplicate delivery IDs and equivalent source groups collapse before the independent-support gate.
- **Executive:** Repeated feedback did not change the approved rule set.
- **Changelog:** Deduplicated correction evidence; candidate remains private.

### learning-scope-limited-by-audience

Receipts: `audienceRedactionChecked + scopedCandidateRecorded`.

- **Before (hold):** The client explanation now uses every reviewer note.
- **Claim boundary:** A correction can alter an authorized view without granting new visibility.
- **Next check:** Replay the client view after removing restricted source records and compare the output.
- **Owner:** The revised client wording uses client-visible facts only.
- **Client:** The recap is clearer without adding internal details.
- **Developer:** The candidate's client grant is checked before fetching examples; hidden rows are excluded from the client projection.
- **Executive:** Audience-specific wording improved without changing permissions.
- **Changelog:** Added a client-scoped correction candidate; no access expanded.

### learning-candidate-shadow-no-default

Receipts: `shadowComparisonRecorded + activeBundleUnchanged`.

- **Before (hold):** The best-looking experimental rule now handles everyone's updates.
- **Claim boundary:** A shadow run is a measurement, not promotion.
- **Next check:** Review false-ready and hold outcomes against the pinned baseline before requesting approval.
- **Owner:** The candidate is being compared with the current rule; your default is unchanged.
- **Client:** Your current summaries still use the same approved rules.
- **Developer:** Shadow output writes a comparison record and has no pointer update on the active bundle.
- **Executive:** The pilot is measuring the candidate without changing default behavior.
- **Changelog:** Recorded shadow comparisons; active rule version unchanged.

### learning-stale-ballot-rechecked

Receipts: `candidateDigestChanged + priorApprovalInvalidated`.

- **Before (hold):** The previous vote still applies after the candidate was edited.
- **Claim boundary:** An approval is only for the exact evidence, text, version and audience reviewed.
- **Next check:** Collect fresh reviewer approval against the new candidate and fact digests.
- **Owner:** An evidence edit invalidated the previous approval. The revised candidate needs review.
- **Client:** Your current published wording is unchanged while the revision is reviewed.
- **Developer:** Changed fact digest invalidated the approval's scope; recompute ballots against the new candidate version.
- **Executive:** The promotion is paused pending approval of the revised evidence.
- **Changelog:** Invalidated stale approval after a candidate revision.

### learning-correction-conflict-veto

Receipts: `contradictionSameScopeConfirmed + hardVetoRecorded`.

- **Before (hold):** Enough council votes can approve around a contradictory receipt.
- **Claim boundary:** A contradiction in required evidence cannot be outvoted.
- **Next check:** Reconcile the two receipts at their source and rerun the evidence evaluator.
- **Owner:** The council held the change because two verified records disagree.
- **Client:** The update is still unverified; the approved summary hasn’t changed.
- **Developer:** Same-scope evidence conflict returns a hard veto before review votes are counted.
- **Executive:** Promotion is blocked until the evidence discrepancy is resolved.
- **Changelog:** Held a candidate on contradictory verified evidence.

### learning-promotion-not-customer-release

Receipts: `approvalScopedToRuleVersion + bundlePointerChangeVerified`.

- **Before (hold):** The new explanation rule proves customers received the feature.
- **Claim boundary:** Promotion updates explanation behavior, not deployment, delivery or payment.
- **Next check:** Verify an exact deployment or customer outcome separately before updating release wording.
- **Owner:** An approved rule is now eligible for this workspace’s future draft explanations.
- **Client:** Your release status hasn’t changed; this update only affects how drafts are written.
- **Developer:** The scoped active-bundle pointer changed; no deploy or communication record was written.
- **Executive:** The workspace adopted an explanation rule, not a product release.
- **Changelog:** Activated a scoped explanation rule version; no deploy or send.

### learning-rollback-pins-old-approved-bundle

Receipts: `rollbackPointerVerified + derivedCacheInvalidationVerified`.

- **Before (hold):** Rollback deleted past approvals and made the old text public.
- **Claim boundary:** Rollback switches the active bundle and retires stale derived views without erasing history.
- **Next check:** Render a fresh draft from the restored bundle and verify that the retired generation cannot serve it.
- **Owner:** The prior approved rule bundle is restored. Review history remains available.
- **Client:** Future drafts use the earlier approved wording rules; nothing was sent.
- **Developer:** Rollback advanced the cache epoch and restored the previous bundle pointer while retaining append-only decisions.
- **Executive:** The rule rollout was reversed without changing release records.
- **Changelog:** Restored prior rule bundle and invalidated derived cache.

### learning-improvements-reconciled-not-guessed

Receipts: `cohortOutcomeComparisonVerified + attemptCostsReconciled`.

- **Before (hold):** The system saved money because cached answers felt faster.
- **Claim boundary:** Cost evidence must include failed attempts and compare equivalent accepted-brief cohorts.
- **Next check:** Review accepted-brief count, denied or held drafts, billed attempts, and correction rate together.
- **Owner:** We can compare the new draft process using recorded calls and accepted briefs, not perceived speed.
- **Client:** No new savings or performance promise is being made to clients.
- **Developer:** Usage reconciles attempts including failures; accepted briefs are the denominator and holds are separately counted.
- **Executive:** Report measured draft acceptance and spend with the pilot denominator and scope attached.
- **Changelog:** Added reconciled cost and quality evidence for a matched pilot cohort.
## Run the offline checks

`node --test tests/check-dgi-2026-011.mjs tests/check-dgi-2026-011-learning.mjs`
