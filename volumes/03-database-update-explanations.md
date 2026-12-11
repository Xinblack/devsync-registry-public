# DGI Volume 03 · Database update explanations

**Status:** Candidate public research set, not a live database, app integration or policy change. All 14 examples are original and synthetic. Every wording view is a private preview until separately approved; the reference neither bills nor publishes.

## What the library adds

| Pattern | Scope | Minimum evidence | Next check |
|---|---|---|---|
| Schema prepared, not applied to production | staging | `schemaApplied` | Do not treat this as a release or begin rollout from this note. |
| Production schema applied | production | `schemaApplied` | Check the backfill receipt and reconciliation before claiming existing records were updated. |
| Existing records updated and reconciled | production | `schemaApplied`, `backfillCompleted`, `rowCountsReconciled` | Keep the target cohort and row-count comparison attached at review. |
| Application version rolled back | production | `rollbackCompleted`, `healthProbePassed` | Verify the database independently before announcing data recovery. |
| Database restore scoped and verified | production | `rollbackCompleted`, `restoreVerified`, `rowCountsReconciled` | Check the reconciliation exceptions and review recovery boundaries. |
| Sign-in retry verified without policy conclusions | isolated | `retryPassed` | Try the hosted sign-in on a fresh allowed account and inspect the permission boundary separately. |
| Access-policy behavior checked in staging | staging | `allowedRoleVerified`, `unrelatedRoleDenied` | Repeat on the reviewed hosted revision before announcing an access-policy release. |
| Webhook replay reduced to one recorded effect in test | isolated | `sameEventReplayed`, `oneEffectRecorded` | Test concurrent delivery and distinct event IDs before generalizing. |
| Matched billing receipt reconciled | production | `providerPaymentSucceeded`, `ledgerEntryMatched` | Check fulfillment or settlement evidence separately if requested. |
| Exact-head isolated checks passed | isolated | `headChecksPassed` | Verify the hosted receipt on this revision and run a targeted smoke test. |
| Hosted smoke check passed at exact revision | production | `releaseSucceeded`, `hostedSmokePassed` | Record the smoke path and keep excluded paths explicit. |
| Recovery walkthrough verified in staging | staging | `recoveryFlowPassed` | Verify authorized incident-scoped production evidence before marking an outage resolved. |
| Adoption measured for an identified cohort | production | `cohortDefined`, `usageObserved` | Compare a separately approved baseline before claiming improvement. |
| Follow-up fix verified at a new revision | isolated | `failureReproduced`, `retestPassed` | Test the new hosted revision before changing customer-facing status. |

## Build order for the app team

1. **Normalize once.** Keep patterns versioned and separate from authorized evidence. Production records need a source type, immutable source reference, source outcome, authorization scope, repository, exact revision, target environment and subject. The subject is the stable ID for the exact migration, job, event, payment, rollout, smoke path or cohort; match relationships upstream and resolve IDs before use. Do not put source artifacts, credentials or any actual receipts into this public repository. The reference accepts only trusted, normalized metadata; it is not a verifier.
2. **Materialize minimal claims.** Adapters should independently validate deployment receipts, migration history, backfill counts and exceptions, rollback scope, auth access assertions, webhook replay records, billing ledger reconciliation and adoption windows. A compiled migration, flag, diff, screenshot, webhook response, previous check or popularity signal is insufficient. A billing receipt does not establish settlement, payout, fulfillment or refund. Separate release, visibility, review and adoption. For pending user impact, say exactly what remains unknown.
3. **Route by intent, not keyword.** A structured intent chooses one approved pattern by exact ID; if several effects are requested, evaluate each independently, keep valid scopes and show any held claims separately. Output owner, client, developer, executive and changelog wording from the same proof. Missing required proof, a mismatched revision/environment/subject or contradictory verified receipts returns a facts-only private fallback, not an invented answer. Review becomes possible, not automatic, on a passing route.
4. **Save once; render many.** Cache only authorized candidate renders keyed by workspace, access-policy version, registry version, canonical evidence digest and audience. Invalidation must follow evidence changes, access changes and accepted corrections. Never promote a draft via cache. Keep raw proof on governed storage and log only aggregate outcome/credit counters. Optional model use is off by default; if approved later, limit it to wording on a validated fact bundle, with a spend cap and no authority over verdict, approval, rollout or publishing.
5. **Add a later fix without rewriting history.** Create an immutable revision-specific correction pointing to its earlier explanation and why it changed. Retain both records and the previous review decision. Capture a failing before-test and a matching after-test, then rerun affected pattern/audience regressions. Keep optional variants reviewable by source and revision, not acceptance by majority confidence.
6. **Measure the pilot.** Replay a redacted, authorized cohort under offline-only mode; score receipt-grounded accuracy, unsupported claims caught, abstention/hold rates, correction rate, latency, and actual provider calls. Compare the same cohort across proposed and legacy renderers before any rollout. A passing fixture is not proof of hosted behavior, adherence or cost savings.

## Concrete contrasts

- **Migration:** “Ran in staging” → “The staging migration passed; the production schema is unverified.” An applied schema and a reconciled backfill are still different claims.
- **Auth:** “Retry works” → “Retry passed in the test fixture; permissions are a separate check.” An access policy needs both an allowed and an unrelated-role denial probe on the authorized environment.
- **Billing:** “Endpoint returned success” → “Delivery was acknowledged; receipt and ledger are not yet reconciled.”
- **Follow-up:** “It’s fixed” → “The follow-up passed the original failing test at the new revision. This does not verify the hosted release.”

Read the [five-style fixture](../fixtures/DGI-2026-003.json) and run `node --test tests/check-dgi-2026-003.mjs`. No model, network, GitHub workflow, or credentials are needed for this test. It verifies the reference, not the DevBrief app.
