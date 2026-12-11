# DGI Volume 04 · Database and Product-Update Scenarios

**40 new synthetic scenarios × 5 different views = 200 additional explanations**, on top of Volume 03. The five views are owner, client, developer, executive and changelog; every one is a candidate for review and none authorizes publication.

These original examples are inspired by routine database and product work across artist, commerce, publishing and operations systems. Their subjects are fictional practice scenarios, not summaries of any existing repository, incident, deployed release, account or transaction. No private logs, code, customer data or credentials are included.

## Import and use

1. Load the fixture in candidate mode and reuse the [Volume 03 router](../council/explain-database-update.mjs). Route one typed intent per effect.
2. Map authorized receipts to the scope of the requested claim. Bind repository, exact revision, subject and environment. Do not copy fixture facts into real records. A successful routing result means the pre-normalized proof supports preparing wording, not that DevBrief independently authenticated or enacted an operation.
3. For unclear intent, wrong environment, missing receipts, unknown outcome or contradicting same-scope receipts, use the private zero-provider fallback. Do not pay for prose that cannot resolve missing proof. Enforce independent access and redaction controls upstream.
4. Audit each contrast: rehearsal vs restore, retry vs permissions, queue restarted vs drained, authorization vs funds captured, sandbox payment vs payout, pilot access vs broad availability, view/click vs conversion, and incomplete evidence vs claimed success. Capture the next check without rewriting older records.

| Scenario | Synthetic training subject | Evidence demands |
|---|---|---|
| index-created | booking date-range lookup | production: indexBuildSucceeded, indexCatalogPresent |
| constraint-validated | artist storefront handle uniqueness | production: constraintDeclared, existingRowsValidated |
| column-compatibility | old and new booking-inbox writers | staging: oldWriterPassed, newWriterPassed |
| default-treated-separately | default visibility for new flash listings | isolated: newDefaultPassed, oldRowsUnchanged |
| migration-aborted | archive receipt field change | production: migrationAbortRecorded, catalogUnchangedVerified |
| replica-schema-observed | catalog read replica | production: primaryMigrationConfirmed, replicaCatalogMatches |
| backfill-paused | historical quote attribution | production: checkpointPersisted, pauseAcknowledged |
| backfill-exceptions | catalog records missing a valid market code | production: reconciliationCompleted, exceptionCountReported |
| dedupe-preview | duplicate guest-list entries | staging: duplicateCandidatesCounted, noDeletesVerified |
| dedupe-merged | repeated support contact rows | production: survivorRowsVerified, referenceLinksReconciled |
| export-redaction | artist sales report export | isolated: allowedColumnsRendered, restrictedColumnsAbsent |
| restore-rehearsal | draft page backup | staging: snapshotRestored, readChecksPassed |
| restore-gap | book notes created after the snapshot | staging: restoreBoundaryRecorded, missingWindowReconciled |
| queue-resumed | thumbnail rendering jobs | production: workerResumed, oldestTaskProgressVerified |
| queue-drained | metadata sync jobs | production: baselineQueueMatched, pendingCountZeroVerified |
| permission-cache | cached moderator role | staging: policyVersionPinned, revokedRoleDeniedAfterRefresh |
| session-expired | expiring dashboard session | isolated: expiredSessionRejected, reauthRedirectPassed |
| tenant-isolation | artist storefront media | staging: ownerTenantAllowed, otherTenantDenied |
| service-account-rotation | nightly report service credential | staging: replacementCredentialAccepted, retiredCredentialDenied |
| signature-invalid | booking event callback | isolated: invalidSignatureRejected, sideEffectsAbsent |
| out-of-order-event | store inquiry status callbacks | isolated: reversedEventOrderReplayed, latestStatePreserved |
| second-event-same-object | two invoices for one storefront | isolated: distinctEventIdsReplayed, independentEffectsRecorded |
| refund-reconciled | reconciled deposit refund | production: refundSucceeded, ledgerRefundMatched |
| payment-authorized-not-captured | uncaptured pilot deposit | production: authorizationConfirmed, captureAbsentVerified |
| charge-test-only | sandbox storefront order | staging: sandboxChargeSucceeded, sandboxLedgerMatched |
| payout-reconciled | merchant cash-out receipt | production: payoutConfirmed, depositMatched |
| invoice-sent-not-paid | sent quote invoice | production: invoiceDispatchConfirmed, paidStatusAbsentVerified |
| feature-flag-off | staged price finder | production: releaseReceiptConfirmed, flagDisabledVerified |
| cohort-enable | artist guide pilot | production: flagEnabledForCohort, excludedTenantDenied |
| deploy-rejected | public service-page revision | production: deploymentRejectionRecorded, activeRevisionVerified |
| ci-skipped | hosted iOS smoke check | isolated: checkSkipRecorded, skipReasonRecorded |
| browser-one-path | booking review on mobile Safari | staging: browserBuildPinned, selectedPathPassed |
| flaky-qa-retest | storefront thumbnail assertions | isolated: priorFailureRecorded, repeatRunsPassed |
| telemetry-pipeline | QR tracking event pipeline | staging: syntheticEventEmitted, syntheticEventObserved |
| conversion-recorded | received pilot inquiry | production: qualifyingActionConfirmed, conversionEventReconciled |
| cohort-denominator | published artist storefront adoption | production: eligiblePopulationConfirmed, activeCohortCountVerified |
| baseline-no-lift | revised welcome tour comparison | production: baselineComparable, observedDeltaInconclusive |
| correction-link-preserved | correction to a production release note | isolated: priorExplanationLinked, correctedFactsValidated |
| repair-narrower-scope | retry after a hosted profile setup bug | staging: originalFailureVerified, scopedFixPassed, otherPathsUntestedRecorded |
| mixed-change-split | one storefront layout patch plus independent role indicator | isolated: independentEffectsConfirmed, separateEvidenceBoundariesRecorded |

Run `node --test tests/check-dgi-2026-004.mjs`. See the [machine-readable 200 views](../fixtures/DGI-2026-004.json). No hosted service or model connection is needed.
