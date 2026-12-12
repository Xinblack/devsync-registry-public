# DGI Volume 06 · Meta Concepting with a Simulated Council

**18 synthetic situations × five audience styles = 90 new explanations.** These examples are original and public-safe. They are adapted from classes of software work, not disclosures about actual projects, buyers, receipts, or repositories.

## What the registry is learning

The unit of learning is **claim → evidence → council decision → bounded explanation → correction**. Save the reasoning pattern, not the underlying repository diary. A product team can reuse the pattern for future work even when the project, audience, and test environment change.

One change can have several truths at once. For a demo, the link may resolve while the protected workflow remains untested. For a game, the panel scripts can pass against simulated state while the full boot still fails. Use separate claims, receipts, and decisions for each. A request received is not a booking, and a quote is not a payment.

### Simulated council method

1. Normalize an authorized evidence packet and pin repository, exact revision, subject, and environment. Do not execute PR content or put raw logs, identifiers, or customer details into public fixtures.
2. Select an approved pattern and choose the audience. The five renderings vary tone and detail, not evidence or certainty.
3. Four deterministic roles vote: **Evidence** checks required receipts and conflicts; **Impact** checks the requested claim against the verified effect; **Release & Privacy** prevents unsafe disclosure and status inflation; **Clarity** checks that the pinned pattern has a bounded rewrite and one concrete next step. In this example, clarity is a template-availability rule, not a language-model judgment.
4. **A failed gate wins.** A complete, bounded packet is ready for human review only. Missing or contradictory evidence holds it; mismatched scope is not reinterpreted as proof. A supported narrower sentence can be suggested privately when there is good evidence for it. Unverified redaction produces no candidate wording. No percentage, fake reviewers, or majority override.
5. Keep the draft, source status, publication state, and correction registry record separate. A reviewer may approve wording or an applicable rule; that never means publishing is authorized. A correction should identify the failed claim and what evidence would change its verdict.

| Candidate | Evidence | Impact | Release & Privacy | Clarity | Decision |
| --- | --- | --- | --- | --- | --- |
| Complete and bounded | Pass | Pass | Pass | Pass | Ready for human review |
| Verified evidence, inflated claim | Pass | Fail | Abstain | Pass | Hold; suggest a narrower private rewrite |
| Missing or wrong-scope receipt | Abstain | Abstain | Abstain | Abstain | Hold for matching evidence |
| Conflicting receipt in exact scope | Fail | Abstain | Abstain | Abstain | Hold and reconcile the conflict |
| Unverified redaction | Abstain | Abstain | Fail | Abstain | Hold; no proposed wording |

Run `node --test tests/check-dgi-2026-006.mjs`. Load the [training fixture](../fixtures/DGI-2026-006.json) in candidate mode and use the [offline simulator](../council/simulate-explanation-council.mjs). It makes **zero provider calls**, records **zero human votes**, and has **no publish action**. It does not authenticate receipts, configure production, or change the DevBrief database.

## Learn from the correction, not the rejected wording

Store each failed sentence as a **negative example**, separate from usable templates. The correction record links a rejected claim to a reusable pattern, explains the failed gate, and stays a candidate until a human accepts it. It does not train the app to repeat the bad sentence or grant publication approval.

- **Rejected:** “The update is live and passed all checks.” **Why:** Preview revision matches and CI failed; public delivery is not confirmed. **Rewrite:** “The review build has the code, but the failed checks still need review. It isn’t a release clearance.” **Reusable rule:** For every release summary, verify public delivery and CI independently.
- **Rejected:** “The full game works on iPhone.” **Why:** Only panel scripts ran with synthetic game state in a browser viewport. **Rewrite:** “Switching the panels worked with real panel code and sample game state; the full game test is still due.” **Reusable rule:** Distinguish fixture, complete game, and physical device test evidence.
- **Rejected:** “Your appointment is confirmed.” **Why:** The record is a request; no staff approval or reservation was recorded. **Rewrite:** “The business received the request in staging. A time wasn’t reserved.” **Reusable rule:** Do not turn a lead record into a reservation or a receipt into settlement.

## Worked cases

### A kinetic corner badge

Intent: `motion-without-layout` · Scope: **isolated** · Receipts: `cssRotorMeasured` + `fixedHitTargetVerified`.

- **Simulated council:** `tested-motion` passes to review when both receipts match. `production-live` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** The badge spins in the test build without moving the home button. Live behavior is still unchecked.
- **Client:** The corner mark now turns smoothly in preview; tapping Home works in the same spot.
- **Developer:** A transform-only rotor moved across the measured frames; the containing anchor’s box was stable.
- **Executive:** Preview met the motion and navigation criteria; release remains separate.
- **Changelog:** Verified continuous icon rotation with a fixed click target in preview.

**Next evidence:** Measure the public build and exercise its real navigation controls.


### A branded startup cover

Intent: `loader-without-wait` · Scope: **isolated** · Receipts: `welcomeBudgetMeasured` + `reducedMotionVerified`.

- **Simulated council:** `tested-loader` passes to review when both receipts match. `faster-production` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** The new loader keeps its existing time limit and honors reduced motion. That doesn’t yet show faster loading.
- **Client:** The opening animation is different; it won’t intentionally hold the welcome screen longer in the tested flow.
- **Developer:** The isolated welcome dismisses within its existing budget and reduced-motion CSS disables the rotor.
- **Executive:** Welcome timing held steady in a controlled test. Production performance is unmeasured.
- **Changelog:** Refreshed startup art without extending the tested welcome delay.

**Next evidence:** Measure first useful interaction on the published site with a slow device.


### An exhibit share link

Intent: `fragment-and-action` · Scope: **isolated** · Receipts: `firstVisitFixtureOpened` + `headingAndActionVisible`.

- **Simulated council:** `tested-share` passes to review when both receipts match. `production-live` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** The link landed at the right exhibit and showed its Start button on a test phone-sized screen.
- **Client:** Recipients can go straight to the named exhibit in the tested preview.
- **Developer:** Fresh-context deep-link navigation placed both target heading and CTA within the viewport below the fixed nav.
- **Executive:** The signed-out preview handoff passed; live mobile verification is outstanding.
- **Changelog:** Checked the exhibit’s heading and action on first visit in preview.

**Next evidence:** Open the published link in a fresh signed-out browser on a phone.


### A protected demo entrance

Intent: `signed-out-entry-vs-access` · Scope: **production** · Receipts: `signedOutEntryReached` + `gateStillDisplayed`.

- **Simulated council:** `gate-reachable` passes to review when both receipts match. `private-flow-verified` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** The link reaches the sign-in page. We haven’t checked what happens after an authorized user signs in.
- **Client:** The shared link takes visitors to the entrance; they still need the required access.
- **Developer:** The anonymous GET reached the expected gate; neither credentials nor post-auth actions were exercised.
- **Executive:** Public entry verified. Protected experience remains untested.
- **Changelog:** Verified the public entry without testing access to the private demo.

**Next evidence:** Use an authorized staging account to test the sign-in handoff without weakening the gate.


### A static visualizer document

Intent: `supported-document-handoff` · Scope: **production** · Receipts: `folderRouteFailed` + `namedDocumentMatched`.

- **Simulated council:** `document-reachable` passes to review when both receipts match. `all-interactions-verified` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** The folder link failed, but the explicit page works. Playback needs its own check.
- **Client:** The visualizer link points to a page that opens; this check didn’t run the controls.
- **Developer:** The directory-form request returned a missing page; the explicit document returned the expected title and body marker.
- **Executive:** Confirmed a working route, not feature readiness.
- **Changelog:** Verified the explicit document after its folder URL failed.

**Next evidence:** Try playback and interaction independently on the corrected URL.


### A selectable share fallback

Intent: `share-clipboard-denied` · Scope: **isolated** · Receipts: `clipboardDenialReplayed` + `manualSelectionVerified`.

- **Simulated council:** `fallback-verified` passes to review when both receipts match. `native-clipboard-verified` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** When copy was blocked in testing, the page showed the link so the visitor could copy it manually.
- **Client:** If the browser refuses to copy, the tested fallback offers the URL as selectable text.
- **Developer:** A controlled clipboard rejection focused the canonical URL field; no success flag was emitted.
- **Executive:** Clipboard-denial recovery tested. Native copy was not established by this case.
- **Changelog:** Added a selectable URL fallback for denied clipboard access.

**Next evidence:** Try native clipboard permissions on a device before claiming successful automatic copies.


### A browser audio studio

Intent: `audio-real-browser-input` · Scope: **isolated** · Receipts: `syntheticInputDecoded` + `nativeAnalyserResponded`.

- **Simulated council:** `test-audio-flow` passes to review when both receipts match. `real-device-verified` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** The test browser played a generated audio file and the meters responded. Phone audio hasn’t been checked.
- **Client:** The audio meter reacted to a sample in our browser test, without sending the file to a server.
- **Developer:** Native browser decoding and analyser samples passed with a generated local audio source; hardware output was not measured.
- **Executive:** Browser audio path verified with generated input. Device coverage is open.
- **Changelog:** Verified local-file decoding and meter response with generated audio.

**Next evidence:** Use a physical phone and a supported example file to check playback and routing.


### A beat-clock scheduler

Intent: `transport-stall-comparison` · Scope: **isolated** · Receipts: `sameStallReplayed` + `lateEventsCounted`.

- **Simulated council:** `bounded-clock-fix` passes to review when both receipts match. `all-latency-fixed` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** The fixed sequencer skipped the late burst in a controlled replay. That isn’t a promise about every device.
- **Client:** After the same simulated stall, the test build resumed without dumping queued notes at once.
- **Developer:** Identical stall input was injected before and after; recorded late scheduling fell to zero in the tested run.
- **Executive:** The regression is resolved for the measured stall. Broader playback performance is unmeasured.
- **Changelog:** Stopped the reproduced burst of overdue sequencer events in the test replay.

**Next evidence:** Run the same replay on a physical phone and record device-specific limits.


### Two game panels

Intent: `feature-scripts-game-fixture` · Scope: **isolated** · Receipts: `realPanelScriptsLoaded` + `gameStateFixtureDeclared`.

- **Simulated council:** `panel-fixture-passed` passes to review when both receipts match. `full-game-verified` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** Switching the panels worked with real panel code and sample game state; the full game test is still due.
- **Client:** The menus passed the test setup. We still need to try them during actual play.
- **Developer:** Exact panel scripts executed with the game bootstrap replaced by a fixture; the receipt covers only the panel transitions.
- **Executive:** Panel regression cleared in isolation. Full-game readiness not established.
- **Changelog:** Passed isolated panel-switch checks with simulated game state.

**Next evidence:** Repeat the sequence in the complete booted game, using a disposable save.


### A founding roster

Intent: `written-save-reopened` · Scope: **isolated** · Receipts: `reviewedRosterCaptured` + `reopenedSaveMatched`.

- **Simulated council:** `save-roundtrip-tested` passes to review when both receipts match. `migration-verified` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** The settlers you chose were the ones in the test save, and a separate slot stayed intact.
- **Client:** The test settlement started with the exact people shown on the review screen.
- **Developer:** Reopened the serialized slot and compared resident identities against the reviewed roster; a sibling slot stayed unchanged.
- **Executive:** One save round trip and its neighboring slot passed. Fleet-wide migration isn't in scope.
- **Changelog:** Verified the reviewed roster survives a test save and reload.

**Next evidence:** Repeat a fresh and an old-slot load on a physical device; do not infer a migration.


### A recommended reading lens

Intent: `suggestion-vs-user-choice` · Scope: **isolated** · Receipts: `explicitChoicePreserved` + `syntheticInputChanged`.

- **Simulated council:** `manual-choice-tested` passes to review when both receipts match. `personalization-proven` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** A changed suggestion didn’t override the lens the user picked in the test.
- **Client:** If a new check-in suggests a different view, your own choice stays in place in the tested flow.
- **Developer:** Synthetic input changed the recommended value; selected state remained user-controlled until reset.
- **Executive:** User control passed an isolated state transition. Personalization effectiveness is unmeasured.
- **Changelog:** Preserved manual lens selection when the suggestion updates.

**Next evidence:** Verify the same sequence with an authorized staging account; measure engagement separately.


### A verified profile save

Intent: `profile-returned-row` · Scope: **staging** · Receipts: `ownerScopedWriteReturned` + `zeroRowFailureReplayed`.

- **Simulated council:** `save-status-tested` passes to review when both receipts match. `public-profile-live` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** Setup shows Saved only when the correct record comes back. Public visibility is a separate check.
- **Client:** You’ll see confirmation only after the staging save returns your own profile.
- **Developer:** Owner-scoped update required a returned matching row; a zero-row response rendered an error, not a success notice.
- **Executive:** Save confirmation is reliable in staging; storefront release still requires proof.
- **Changelog:** Prevented false “Saved” confirmations when no profile row is returned.

**Next evidence:** Read the published page separately before announcing it is visible.


### A service storefront preview

Intent: `preview-vs-published-store` · Scope: **isolated** · Receipts: `draftPreviewRendered` + `publicActionWithheld`.

- **Simulated council:** `preview-verified` passes to review when both receipts match. `storefront-available` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** The owner can preview the storefront without opening it to customers.
- **Client:** You can review how the page looks before the public link is available.
- **Developer:** Draft UI rendered with inquiry and checkout actions withheld; no publication mutation ran.
- **Executive:** Private preview available in the test. No public storefront release was authorized.
- **Changelog:** Added a private storefront preview without publishing or accepting requests.

**Next evidence:** Publish a disposable staging storefront and verify a fresh guest can see it.


### A service request receipt

Intent: `inquiry-not-booking` · Scope: **staging** · Receipts: `scopedLeadRecorded` + `copyDoesNotConfirmSlot`.

- **Simulated council:** `inquiry-received` passes to review when both receipts match. `appointment-confirmed` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** The business received the request in staging. A time wasn’t reserved.
- **Client:** Your request was received in the test; the business still has to confirm your appointment.
- **Developer:** Persisted the organization-scoped inquiry and verified the receipt carries no reservation or appointment ID.
- **Executive:** Inquiry intake verified. A confirmed appointment is a separate outcome.
- **Changelog:** Verified request receipt without treating it as a booking.

**Next evidence:** Test an explicit staff approval path before describing an appointment as booked.


### A quote-first package

Intent: `quote-only-vs-paid` · Scope: **isolated** · Receipts: `quoteOnlyPathExercised` + `checkoutDisabledByDesign`.

- **Simulated council:** `quote-path-tested` passes to review when both receipts match. `payment-settled` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** A customer can ask about the package in testing. There’s no checkout or payment receipt.
- **Client:** You can request a quote through the tested flow; there’s no payment step yet.
- **Developer:** An inquiry path exists without a checkout mapping; it cannot produce a settlement receipt.
- **Executive:** Quote path available; payment integration and settlement are unverified.
- **Changelog:** Verified package inquiries while keeping checkout disabled.

**Next evidence:** Match a seller and exact package in a sandbox and verify a signed payment event before exposing checkout.


### A reviewed preview build

Intent: `merge-preview-ci-separate` · Scope: **preview** · Receipts: `exactPreviewRevisionMatched` + `ciFailureRecorded`.

- **Simulated council:** `preview-synced-with-failure` passes to review when both receipts match. `release-cleared` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** The review build has the code, but the failed checks still need review. It isn’t a release clearance.
- **Client:** The changes are visible in the preview; the public site isn’t confirmed updated.
- **Developer:** The preview revision matched the merged change while its CI recorded failure. Neither evidence is substituted for production.
- **Executive:** Preview sync verified; CI and public release gates remain open.
- **Changelog:** Synced reviewed changes to preview with CI failures still unresolved.

**Next evidence:** Inspect the failed checks and confirm the exact artifact on the public site before clearing release.


### A public card accessibility pass

Intent: `public-catalog-no-gate-change` · Scope: **isolated** · Receipts: `accessLabelsMatchedRules` + `targetGatesUnmodified`.

- **Simulated council:** `labels-tested` passes to review when both receipts match. `access-bypassed` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** We clarified which cards open now and which still require a sign-in or code.
- **Client:** The menu tells you what access you need before you open a demo. It doesn’t change the requirement.
- **Developer:** Compared display labels with route configuration and verified the patch did not change gate enforcement.
- **Executive:** Access communication improved; authorization policy was unchanged.
- **Changelog:** Made demo access requirements explicit without changing gates.

**Next evidence:** Check the public catalog and complete sign-in only with authorized test identities.


### A local save recovery notice

Intent: `local-storage-denial` · Scope: **isolated** · Receipts: `storageWriteDenied` + `recoveryStateVerified`.

- **Simulated council:** `fallback-tested` passes to review when both receipts match. `durability-proven` fails the Impact vote; keep only a narrower private rewrite.
- **Owner:** When the browser rejected a save, the test showed a warning instead of saying Saved.
- **Client:** If the browser can’t save, the tested page tells you instead of silently losing the update.
- **Developer:** A synthetic storage rejection triggered the unsaved state; the next successful write restored the status.
- **Executive:** Failure reporting and retry passed; long-term storage durability was not measured.
- **Changelog:** Verified a visible warning and recovery after a rejected local save.

**Next evidence:** Reload with a valid save and test quota loss on a physical browser separately.

