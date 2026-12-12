# DGI Volume 07 · Data Boundaries and Recovery

**14 original synthetic patterns × 5 audiences = 70 candidate explanations.** No real account, release, client, telemetry, or business event is described. The **Before** lines are intentionally unsupported examples, not approved output.

## Use in candidate mode

Load the [fixture](../fixtures/DGI-2026-007.json) with the [reference router](../council/explain-database-update.mjs). Select one intent and bind both verified receipts to the exact repository, revision, subject, and environment. Each variant describes the same outcome boundary. The boundary and before example are training annotations, not renderer inputs. Do not treat a typed receipt or an absence without defined scope as authentication. A synthetic test environment is not real production evidence.

The router has zero provider calls and does not publish. Missing, failed, mis-scoped, contradictory, or insufficiently redacted evidence holds the draft for review; a stronger synonym does not resolve the gap. Use each **Next check** to capture the missing evidence rather than paying a model to sound more certain. Run `node --test tests/check-dgi-2026-007.mjs` in the registry checkout.

## Patterns

### Archived ferry waiting-time board

`snapshot-label-aged` · **isolated** · receipts: `displayAgeBoundaryObserved` + `snapshotRetainedReadOnly`.

**Before (hold):** The ferry has stopped running.

**Claim boundary:** Display age concerns a recorded value, not the underlying service.

- **Owner:** The board hides the old wait estimate and keeps the labeled snapshot; ferry service itself wasn’t checked.
- **Client:** The previous wait time no longer looks current. The older record is still available for context.
- **Developer:** The display clock cleared the aged headline without fetching; the stamped snapshot remained read-only.
- **Executive:** Stale-value presentation improved. Current service status remains unverified.
- **Changelog:** Retired aged wait estimates while retaining the timed snapshot.

**Next check:** Refresh the live source before describing current operations.

### Timed equipment return window

`scheduled-window-not-final` · **isolated** · receipts: `scheduledCloseReached` + `officialEventNotObserved`.

**Before (hold):** The return outcome is final.

**Claim boundary:** A clock boundary can end a window without providing final resolution.

- **Owner:** The return window ended. We don’t yet have the official return result.
- **Client:** You’re past the deadline shown on the board; the final outcome hasn’t been confirmed.
- **Developer:** The scheduled window crossed its cutoff. No matching authoritative terminal event was observed in the test source.
- **Executive:** Window closed; resolution remains open.
- **Changelog:** Separated the scheduled close from the final result.

**Next check:** Check the authoritative event record for the exact window.

### Maintenance readings across routes

`mismatched-lane-hidden` · **isolated** · receipts: `oldLaneResponseArrived` + `mismatchedScopeHidden`.

**Before (hold):** The new route’s sensor is down.

**Claim boundary:** Suppressing a mismatched receipt says nothing about the selected source’s health.

- **Owner:** A delayed reading from another route stayed hidden. The selected route still needs its own reading.
- **Client:** The app now waits for the right sensor instead of showing a prior route’s number.
- **Developer:** The delayed result failed route-and-sensor identity matching and was omitted from the current view.
- **Executive:** Cross-route carryover prevented. Current sensor availability is not established.
- **Changelog:** Kept old-route readings out of the selected route.

**Next check:** Fetch an exact reading for the selected route and sensor.

### Paged archive browser

`append-retry-preserves-records` · **isolated** · receipts: `appendFailureObserved` + `sameCursorRecovered`.

**Before (hold):** The archive ended at page one.

**Claim boundary:** A failed next page is not a permanent end and does not invalidate prior records.

- **Owner:** The archive kept page one when page two failed, then retried the same page successfully in testing.
- **Client:** Already-loaded items stayed visible, and Retry picked up where the archive stopped.
- **Developer:** The paginated observer retained cached results after append rejection and recovered the unchanged cursor.
- **Executive:** Pagination recovery verified in a controlled test; hosted coverage pending.
- **Changelog:** Preserved loaded records when a later archive page needed retry.

**Next check:** Exercise the same retry in hosted staging with the actual source adapter.

### Overlapping meeting catalog results

`display-dedupe-not-store-delete` · **isolated** · receipts: `duplicateRenderedKeysReproduced` + `underlyingRowsUnchanged`.

**Before (hold):** Duplicate meeting records were removed from the database.

**Claim boundary:** Display deduplication is not storage cleanup.

- **Owner:** Repeated meetings show once in the list. No stored records were deleted.
- **Client:** The duplicate cards are gone from view; the original data is unchanged.
- **Developer:** The projection keeps the first stable key across pages without writing to the source tables.
- **Executive:** Duplicate cards suppressed; no data migration or cleanup performed.
- **Changelog:** Collapsed duplicate result cards without changing stored records.

**Next check:** Inspect duplicate source rows separately before proposing any data change.

### Indoor air quality minute chart

`historical-boundary-valid-bars` · **isolated** · receipts: `fixtureTimeBoundariesValidated` + `invalidIntervalsOmitted`.

**Before (hold):** The station provided a complete time series.

**Claim boundary:** Rejecting bad intervals can reduce coverage; a gap is not a measured zero.

- **Owner:** The chart uses completed, valid readings and leaves missing minutes blank.
- **Client:** Only confirmed intervals are charted. Blank space doesn’t mean the reading was zero.
- **Developer:** The fixed timeline retained gaps after partial, duplicate, and out-of-window fixture rows were excluded.
- **Executive:** Chart validation passed with incomplete test coverage in the source data.
- **Changelog:** Preserved gaps instead of inventing missing chart intervals.

**Next check:** Compare coverage to independently exported station readings.

### Archived reservation offer

`archive-offer-not-fulfilled` · **isolated** · receipts: `archivedOfferMatched` + `issuedConfirmationMissing`.

**Before (hold):** The archived price was paid and the booking went through.

**Claim boundary:** An observed quote is not fulfillment or a transaction.

- **Owner:** The offer matched the archive. No booking or payment was confirmed.
- **Client:** We found the price shown at the time, not a charge or completed reservation.
- **Developer:** The archived quote matched the item and timestamp; no confirmation or payment identifier was verified.
- **Executive:** Offer verified. Fulfillment and payment remain unverified.
- **Changelog:** Recorded the archived offer without inferring a completed booking.

**Next check:** Look for a confirmation and a separately reconciled payment receipt.

### Timed queue replay

`cohort-horizon-excluded` · **isolated** · receipts: `longWindowFixtureAccepted` + `shortWindowFixtureExcluded`.

**Before (hold):** The replay proves the rule works for every window length.

**Claim boundary:** Eligibility or exclusion does not establish cross-cohort performance.

- **Owner:** The replay reads the longer windows only. It can’t tell us how the shorter ones perform.
- **Client:** This check applies to one timing window; the shorter window was deliberately left out.
- **Developer:** The runner accepted exact long-window rows and rejected short-window rows before classification.
- **Executive:** Replay scope verified for one cohort. Short-window outcomes are not measured.
- **Changelog:** Kept shorter windows out of the long-window replay.

**Next check:** Use a separate, representative archive to evaluate the shorter window.

### Catalog merge validation

`workflow-red-not-same-cause` · **isolated** · receipts: `baseAndCandidateReportedFailure` + `matchingCauseNotObserved`.

**Before (hold):** Both builds failed for the same known reason, so the change is cleared.

**Claim boundary:** Matching failure status does not identify a shared cause.

- **Owner:** Both checks failed, but we can’t tell whether they failed for the same reason.
- **Client:** The checks are not clear to ship; the two failure causes still need confirming.
- **Developer:** Base and candidate reported red for the same workflow name. Job-level causes were not matched.
- **Executive:** Validation failed on both revisions; shared cause not established.
- **Changelog:** Kept the release gate open pending failure diagnosis.

**Next check:** Recover job logs or reproduce the exact failing stage for both revisions.

### Workshop tutorial transition

`craft-transition-without-save-write` · **isolated** · receipts: `canonicalDoorAndRecipeExercised` + `fixtureCheckpointVerified`.

**Before (hold):** Every player can finish the story now.

**Claim boundary:** Canonical functions in a controlled fixture are not a fresh full browser playthrough.

- **Owner:** The workshop handoff passed a focused test with the real craft rules. A fresh playthrough is still needed.
- **Client:** The tutorial step worked in a controlled test; that doesn’t yet cover the full journey.
- **Developer:** The harness exercised the canonical door, station requirement and recipe via a simulated arrival; no existing save was edited.
- **Executive:** Targeted workshop transition passed. End-to-end playthrough remains open.
- **Changelog:** Verified the workshop transition in a disposable fixture.

**Next check:** Replay a fresh tutorial through the door, recipe, and later milestone in a browser.

### Progress milestone tracker

`quest-stall-not-level-cap` · **isolated** · receipts: `objectiveStoppedChanging` + `laterExperienceIncreased`.

**Before (hold):** The player hit a hard level cap.

**Claim boundary:** One stalled objective must not be reclassified as an XP cap.

- **Owner:** The objective stopped moving, but experience kept going up. That isn’t a level cap.
- **Client:** One task is stuck; the test still recorded further experience gains.
- **Developer:** The quest-state marker stayed unchanged across samples while later experience events continued.
- **Executive:** Objective blockage confirmed. A progression cap was not observed.
- **Changelog:** Separated a stalled objective from continuing experience gain.

**Next check:** Fix and replay the blocked objective, then continue the progression test.

### Trial eligibility preview

`preview-window-not-activation` · **isolated** · receipts: `windowLedgerFixturePassed` + `signupActivationNotExercised`.

**Before (hold):** New signups now get trial access automatically.

**Claim boundary:** A working timer and ledger are not a verified enrollment or entitlement.

- **Owner:** The trial timer passed its fixture, but signup isn’t verified to grant access.
- **Client:** The trial window is defined. Automatic access at signup has not been tested.
- **Developer:** The controlled ledger test verified the duration; no enrollment or entitlement receipt was exercised.
- **Executive:** Trial timing validated. Signup activation remains unverified.
- **Changelog:** Verified trial duration without claiming automatic activation.

**Next check:** Test signup, expiry, and effective access in isolated hosting.

### Printable workshop information card

`identity-direct-link-not-handoff` · **isolated** · receipts: `onlyVerifiedDestinationExposed` + `customerDeliveryNotExercised`.

**Before (hold):** Customers received and used the card.

**Claim boundary:** Verifying the target during generation is not proof of delivery, scan, or use.

- **Owner:** The card points to the verified page. No customer handoff was tested.
- **Client:** The link was checked while making the card. We haven’t verified anyone received or opened it.
- **Developer:** Generation was gated on the exact destination; no recipient delivery or scan receipt was produced.
- **Executive:** Destination validated; customer handoff remains unmeasured.
- **Changelog:** Verified the generated destination without claiming delivery.

**Next check:** Test a fresh recipient handoff and scan outside the authoring browser.

### Read-only quality-report preview

`privilege-scoped-report-not-grant` · **isolated** · receipts: `syntheticScopeMatched` + `actualPrivilegeChangeNotPerformed`.

**Before (hold):** The entire team now has report access.

**Claim boundary:** A scoped preview is not a live role assignment.

- **Owner:** The display showed only the allowed test reports. No team roles changed.
- **Client:** The preview demonstrates what the view should show, not who has real access today.
- **Developer:** The synthetic subject passed the view-scope check; no entitlement or membership rows were modified.
- **Executive:** View scope tested. Access rollout did not occur.
- **Changelog:** Verified report scoping in a fixture without changing permissions.

**Next check:** Verify permissions with an authorized staging account before rollout.
