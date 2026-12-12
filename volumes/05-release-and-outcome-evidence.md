# DGI Volume 05 · Release and Outcome Evidence

**20 synthetic scenarios × five audience styles = 100 new explanations.** These are fictional training examples, not claims about real customers, releases, shipments, analytics, or revenue.

## Core rule: describe the outcome the evidence actually proves

A merged PR isn't a deployed build. A reachable route isn't a completed action. A tracking receipt isn't a qualified lead. A verified test isn't broad availability. State what was observed, what wasn't, and what one check would settle next. Avoid paying a model to rephrase uncertainty or make it sound definitive.

### Developer handoff

1. Load the [JSON fixture](../fixtures/DGI-2026-005.json) in **candidate mode** and reuse the [offline reference router](../council/explain-database-update.mjs). Select one intent per independently verifiable effect.
2. Bind the receipt to repository, exact revision, subject, and environment using an authorized adapter. A typed or structurally valid receipt is not authentication. Where an absence is relevant, the adapter must record the searched time window and boundary; lack of evidence is not proof a real action never occurred.
3. Use the same evidence and claim boundary across owner, client, developer, executive, and changelog views. Only the detail and vocabulary should change.
4. Missing, conflicting, cross-revision, wrong-environment, or unredacted evidence holds the draft. Keep it private with zero provider calls, and ask for the missing check rather than spending credits on a stronger claim. Human review and publication are separate.
5. Run `node --test tests/check-dgi-2026-005.mjs`. This tests reference fixtures, not the live DevBrief app.

## Scenario library

### Public directory artifact

Intent: `release-artifact-mapped` · Evidence scope: **production** · Receipts: `liveArtifactIdentified` + `deployedRevisionMatched`.

- **Owner:** The live directory is serving the reviewed build. We still need to try the changed route as a visitor.
- **Client:** Your new directory build is live. We’re checking the actual visitor path before calling the change verified.
- **Developer:** The production artifact matched the reviewed revision; no interaction receipt is attached.
- **Executive:** Release confirmed. Customer-path verification is still open.
- **Changelog:** Reviewed directory build is live; public-route check pending.

**Next check:** Smoke-test the affected public route with the deployed artifact.

### Regional downloads

Intent: `rollout-region-diverged` · Evidence scope: **production** · Receipts: `regionBuildsObserved` + `rolloutMismatchVerified`.

- **Owner:** Some regions still serve the previous download build. Don’t announce a full rollout yet.
- **Client:** The update may not appear for everyone at the same time. We’ve confirmed regional differences and are checking the remaining locations.
- **Developer:** The same release marker returned different immutable artifact revisions by region; rollout parity is not established.
- **Executive:** Partial rollout confirmed. Broad availability remains unverified.
- **Changelog:** Regional download rollout remains partial.

**Next check:** Retest affected regions before announcing universal availability.

### Catalog image refresh

Intent: `cache-canary-passed` · Evidence scope: **production** · Receipts: `canaryCacheRefreshed` + `specificAssetServed`.

- **Owner:** The test image refreshed through the public cache. That’s not proof the rest of the gallery refreshed.
- **Client:** The sample image now appears correctly at the tested location. Other images haven’t been checked yet.
- **Developer:** A cache canary served the expected asset digest; no site-wide invalidation receipt exists.
- **Executive:** One asset verified through cache; wider refresh not measured.
- **Changelog:** Verified the catalog image canary only.

**Next check:** Check the other affected assets before expanding the claim.

### Event guide link

Intent: `redirect-link-contract` · Evidence scope: **production** · Receipts: `redirectChainRecorded` + `terminalRouteVerified`.

- **Owner:** The guide link reaches the right page. This doesn’t tell us whether the button there works.
- **Client:** The old guide link now reaches the intended page. We’re treating the action on that page as a separate check.
- **Developer:** Recorded the redirect chain and terminal route; request completion was outside the probe.
- **Executive:** Navigation handoff verified; completion not established.
- **Changelog:** Restored navigation from the old guide URL.

**Next check:** Test the page action independently from navigation.

### Printed catalog card

Intent: `scan-handoff-verified` · Evidence scope: **isolated** · Receipts: `renderedCodeDecoded` + `decodedDestinationMatched`.

- **Owner:** The card’s QR decodes to the correct page in testing. Try a printed copy before ordering a run.
- **Client:** The QR artwork points to the intended page. A printed sample is the next check.
- **Developer:** Decoded the actual rendered barcode and compared its resulting URL to the approved destination; physical scan not exercised.
- **Executive:** Digital artwork passed. Print proof remains open.
- **Changelog:** Rendered catalog QR destination verified.

**Next check:** Test a physical print at intended size and lighting.

### Legacy workshop tags

Intent: `old-links-future-only` · Evidence scope: **production** · Receipts: `legacyAliasAccepted` + `historicalReplayNotPerformed`.

- **Owner:** Old workshop links can count new visits now. Earlier missed visits weren’t recovered.
- **Client:** The links you already shared can register future activity. Past visits won’t appear just because tracking changed.
- **Developer:** The production parser normalized the previous campaign alias for new requests. No event replay or backfill was performed.
- **Executive:** Forward measurement restored; prior totals remain incomplete.
- **Changelog:** Restored tracking for future visits through older workshop links.

**Next check:** Report future visits separately from earlier uncounted activity.

### Registration funnel

Intent: `analytics-stage-joined` · Evidence scope: **staging** · Receipts: `entryStageRecorded` + `completionStageCorrelated`.

- **Owner:** The staging report joined the test arrival to its completion. That was not a real signup.
- **Client:** The test showed those two steps can appear together in the report. No customer action was counted.
- **Developer:** Matched staging arrival and completion receipts under one scoped test origin; no production row was used.
- **Executive:** Funnel linkage shown in staging, not customer demand.
- **Changelog:** Verified test-only arrival and completion linkage.

**Next check:** Check consent and the same event path in an approved production probe.

### Resource page consent

Intent: `consent-path-separated` · Evidence scope: **production** · Receipts: `permissionOffEventAbsent` + `permissionOnTestAccepted`.

- **Owner:** The test recorded an event with consent and none without it. We verified only the tested path.
- **Client:** The resource page respected the consent choice in our check. This was a narrowly scoped test.
- **Developer:** Matched opt-in event receipt and controlled opt-out absence across the same path, collector window and build.
- **Executive:** Consent branches behaved as expected in the controlled probe.
- **Changelog:** Verified the resource page’s two consent branches in one probe.

**Next check:** Check separate browsers before generalizing the result.

### Contact-page experiment

Intent: `control-vs-lift` · Evidence scope: **production** · Receipts: `assignmentBalanced` + `outcomeNotConclusive`.

- **Owner:** Both versions are getting traffic, but we don’t know which gets more inquiries yet.
- **Client:** The comparison is underway. There isn’t enough evidence to call a winner.
- **Developer:** Allocation was checked; the prespecified outcome threshold was not reached.
- **Executive:** Exposure verified. No reliable lift estimate yet.
- **Changelog:** Confirmed experiment traffic allocation; no winner declared.

**Next check:** Wait for the planned sample and outcome window.

### Estimate request button

Intent: `intent-without-confirmation` · Evidence scope: **production** · Receipts: `attemptCaptured` + `downstreamReceiptAbsent`.

- **Owner:** Someone started the estimate step, but we haven’t confirmed the request arrived.
- **Client:** The estimate button registered an attempt. We can’t yet say your team received a request.
- **Developer:** An attempt event exists; no matching downstream acknowledgement was observed within the checked window.
- **Executive:** Interest signal only. Do not count a received lead.
- **Changelog:** Estimate attempt detected without a confirmed receipt.

**Next check:** Check the receiving queue before attributing an inquiry.

### Welcome notification

Intent: `test-message-not-public` · Evidence scope: **isolated** · Receipts: `testInboxReceipt` + `externalAudienceExcluded`.

- **Owner:** The welcome message reached our test inbox only. No customer mailing went out.
- **Client:** We received the preview message. Nothing was sent to customers in this test.
- **Developer:** Isolated delivery receipt matched the test inbox; external audience was excluded from execution.
- **Executive:** Notification preview delivered; customer release not performed.
- **Changelog:** Welcome preview delivered to test inbox only.

**Next check:** Obtain approved release and test one real path separately.

### Order notice delivery

Intent: `accepted-not-received` · Evidence scope: **production** · Receipts: `providerAccepted` + `deliveryUnverified`.

- **Owner:** The mail provider accepted the notice. We don’t know if the recipient received it.
- **Client:** The update was handed to the email provider. Arrival in the recipient’s inbox isn’t confirmed.
- **Developer:** Provider enqueue acknowledgement exists; no delivery callback or recipient acknowledgement is attached.
- **Executive:** Dispatch accepted, delivery unknown.
- **Changelog:** Order notice accepted by the email provider.

**Next check:** Wait for delivery or failure evidence before updating the customer record.

### Partner digest release rehearsal

Intent: `outbound-approved-not-sent` · Evidence scope: **staging** · Receipts: `approvedCopyPinned` + `queueOnlyVerified`.

- **Owner:** The approved draft is queued in the rehearsal. It hasn’t gone anywhere.
- **Client:** The digest is ready for the test queue, but no recipient has been contacted.
- **Developer:** The rehearsal pinned the approved copy and recipient set; no dispatch receipt exists.
- **Executive:** Prepared and approved in rehearsal; no external send.
- **Changelog:** Pinned approved copy in the rehearsal queue.

**Next check:** Recheck approval and recipient immediately before an authorized send.

### Quote confirmation re-entry

Intent: `repeat-entry-no-duplicate` · Evidence scope: **staging** · Receipts: `identicalAttemptReplayed` + `notificationCountUnchanged`.

- **Owner:** Repeating the same test submission didn’t send a second notice. New requests weren’t part of this test.
- **Client:** If we repeat the same test request, the system doesn’t send it twice. We still need to check the separate new-request path.
- **Developer:** Replayed one submission key and rechecked the isolated notification count; distinct-key behavior not covered.
- **Executive:** Duplicate replay suppressed in staging. New-request path remains untested.
- **Changelog:** Prevented a duplicate notice in the staging replay.

**Next check:** Try a genuinely new request next to confirm it still creates a notice.

### Shareable vendor sheet

Intent: `attachment-version-pinned` · Evidence scope: **isolated** · Receipts: `renderedFileMatched` + `draftAttachmentMatched`.

- **Owner:** The draft contains the same vendor sheet we reviewed. Nobody has received it.
- **Client:** The reviewed version is attached to the draft. It hasn’t been sent.
- **Developer:** Matched the approved rendered file fingerprint to the isolated draft attachment; no transport evidence exists.
- **Executive:** Attachment revision verified; communication not dispatched.
- **Changelog:** Verified the reviewed file in the draft attachment.

**Next check:** Verify the file attached to the final approved message before dispatch.

### Booking timetable feature

Intent: `rollback-old-state-visible` · Evidence scope: **production** · Receipts: `rollbackRevisionObserved` + `priorBehaviorObserved`.

- **Owner:** The old timetable behavior is back. That doesn’t undo any data written while the change was active.
- **Client:** The previous timetable is showing again. We’re checking whether anything submitted during the change needs attention.
- **Developer:** Observed prior artifact and behavior after rollback; persistence and intervening write effects were not reconciled.
- **Executive:** Behavior restored. Data reconciliation remains separate.
- **Changelog:** Restored previous timetable behavior; data effects not validated.

**Next check:** Check whether any writes made before rollback need separate handling.

### Gallery upload fallback

Intent: `partial-fallback-path` · Evidence scope: **production** · Receipts: `fallbackExercised` + `narrowInputPassed`.

- **Owner:** Small uploads are working through the fallback. Large uploads are still unverified.
- **Client:** The workaround restored the tested small upload. We haven’t verified larger files yet.
- **Developer:** The fallback path succeeded for one bounded fixture; large-payload and recovery paths were out of scope.
- **Executive:** Narrow mitigation verified. Full resolution remains open.
- **Changelog:** Small gallery upload verified through fallback.

**Next check:** Test representative large files and failure recovery separately.

### Search health page

Intent: `incident-alert-cleared` · Evidence scope: **production** · Receipts: `checkSignalRecovered` + `alertStateCleared`.

- **Owner:** The check is green and the alert closed. That doesn’t tell us how many people were affected earlier.
- **Client:** The service check recovered. We’ll report earlier impact only after the records have been reviewed.
- **Developer:** The monitored signal recovered and the alert cleared; no impact window was reconciled.
- **Executive:** Current health recovered. Historical impact unknown.
- **Changelog:** Search health alert cleared after monitor recovery.

**Next check:** Check historical error counts before describing impact.

### Partner reporting sandbox

Intent: `readonly-access-observed` · Evidence scope: **staging** · Receipts: `permittedReportOpened` + `mutationDenied`.

- **Owner:** The test partner can view the report but couldn’t edit it. That’s one role in staging.
- **Client:** The test account can see the report, and its edit attempt was blocked. Live access hasn’t been checked.
- **Developer:** One scoped role passed a permitted read and an expected denied mutation; other resources and production were not exercised.
- **Executive:** Staging role boundary verified for the tested report.
- **Changelog:** Verified read-only report behavior for one staging role.

**Next check:** Probe other roles and the live environment separately if authorized.

### Membership checkout entry

Intent: `payment-link-reachable` · Evidence scope: **production** · Receipts: `checkoutRouteReached` + `displayedPlanMatched`.

- **Owner:** The checkout link opens the expected plan. We haven’t proven anyone can pay through it.
- **Client:** The membership button takes visitors to the right plan. We didn’t make a charge to test it.
- **Developer:** The public checkout route and displayed plan matched; no payment, entitlement or payout receipt exists.
- **Executive:** Checkout entry verified. No payment or revenue evidence.
- **Changelog:** Verified checkout navigation and displayed membership plan.

**Next check:** Verify commerce events in an authorized test without charging a real card.
