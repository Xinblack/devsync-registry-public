# DGI Volume 09 · Audience Adaptation and Presentation

**14 synthetic scenarios × five audiences = 70 explanations.** No actual client, account, event, workspace, release, or analytics data is represented. “Before” lines are intentionally unsupported. These are candidates for review, not deployed DevBrief logic.

## One evidence packet, many readings

Select the intent and bind verified receipts to the exact repository, revision, subject, and environment. Check redaction before rendering. Only then choose a summary for the authorized audience. Keep blocked states, what was verified, uncertainty, and any consequential limitation visible in every version. A shorter update may omit mechanics, not blockers; a technical update may add scoped mechanics, not invent more work.

| Audience | What should come first | What never changes |
| --- | --- | --- |
| Owner | Outcome, remaining decision, next proof | Authority, uncertainty and release state |
| Client | What changes for them and the next action available to them | Access rights and verified scope |
| Developer | Mechanism, environment and failure boundaries | Facts and source provenance |
| Executive | Decision, risk and measured impact, if any | Hypotheses remain hypotheses |
| Changelog | Observable behavior change in a compact sentence | Known hold states or restrictions that affect use |

## Presentation and privacy contract

- Treat high contrast, reduced motion, localization, and print as display settings. They do not trigger jobs, change units, grant access, or expand export scope. Respect the system motion preference and leave a readable status description independent of color.
- Route from an explicit, authorized audience selection on each request. Never infer authority from a chosen preset, URL, or phrasing. A trusted caller should bind cache entries to repository, revision, subject, environment, audience, viewer privacy scope, redaction version, and variant version. Never reuse cached text after a scope mismatch. Treat unrecognized audience selections as a hold, not as a default to a more privileged view.
- Keep draft edits private. Public proof requires an independently verified public projection for the exact revision, observed without access that an ordinary reader lacks. A public artifact never makes its private notes public.
- Record presentation observations and business outcomes separately. Do not replace a missing result with zero or upgrade “not measured” into “no impact.” The concise changelog can still say “unverified.”
- Store an action label separately from authorization. “Review” and “Approve” can be presented to different audiences but backend policy governs both. The router exposes one safe next evidence check, not executable audience actions. Any proposal for real action handoffs needs independent authorization.
- Do not pass raw notes, untrusted receipts, or arbitrary caller-provided prose into the renderer. This reference router assumes a validated upstream adapter; it does not implement authentication, audience entitlements, caching, translations, or accessibility conformance. The fixture tests those explanation boundaries, not a production UI.

**Zero-provider route:** Resolve a known intent, validate evidence, select the matching variant, then stop at private review. Style/preset fields supplied by a caller do not alter the router output. If a receipt is missing, contradictory, mis-scoped or insufficiently redacted, hold the explanation before trying to polish it. Run `node --test tests/check-dgi-2026-009.mjs` with the [fixture](../fixtures/DGI-2026-009.json) and [reference router](../council/explain-database-update.mjs).

## Cases

### Plain-language permission notice

`presentation-plain-copy-same-access` · **isolated** · receipts: `plainNoticeRendered` + `permissionPolicyUnchanged`

**Before (hold):** The shorter notice gives everyone access.

**Claim boundary:** The notice changed; permission enforcement did not.

- **Owner:** The notice is easier to read. Access rules stayed the same.
- **Client:** You can read the notice faster; it does not give you new access.
- **Developer:** Copy shortened without modifying the permission check.
- **Executive:** Less reading; unchanged access policy.
- **Changelog:** Simplified the permission notice without changing access.

**Next check:** Recheck the notice against access settings before sharing.

### Short readiness summary

`presentation-concise-blocker-visible` · **isolated** · receipts: `shortBlockerRendered` + `matchingExportCheckFailed`

**Before (hold):** The release is ready.

**Claim boundary:** The shorter version must retain the outstanding issue that changes the decision.

- **Owner:** The short update still flags the failed export check. Hold the release.
- **Client:** The export check still failed, even in the shorter update.
- **Developer:** Concise rendering preserves the failing export assertion and hold flag.
- **Executive:** Hold release: export check failed.
- **Changelog:** Kept the export blocker visible in short summaries.

**Next check:** Retest the outstanding issue before marking the release ready.

### Technical detail on a retry

`presentation-technical-detail-not-execution` · **isolated** · receipts: `technicalDetailsRendered` + `jobDispatchNotObserved`

**Before (hold):** The detailed view ran the job again.

**Claim boundary:** Expanding technical details explains a retry but does not run one.

- **Owner:** The deep dive shows how the retry works without running the job.
- **Client:** You can see more about the failed attempt; opening details will not rerun it.
- **Developer:** Expanded diagnostics displayed retry metadata without dispatching a job.
- **Executive:** More diagnostics available; no new job execution.
- **Changelog:** Added read-only retry details.

**Next check:** Use the test runner separately when another result is needed.

### High-contrast status panel

`presentation-high-contrast-not-full-audit` · **isolated** · receipts: `panelContrastPassed` + `auditLimitedToPanel`

**Before (hold):** The whole app is now accessible.

**Claim boundary:** A contrast check on one panel cannot establish application accessibility.

- **Owner:** The tested status panel passed contrast in the new preset; the rest of the app wasn’t audited.
- **Client:** The tested status panel is easier to distinguish in the high-contrast preset.
- **Developer:** Measured panel token pairs passed the selected contrast check; audit scope excludes other screens.
- **Executive:** Contrast passed for one tested panel. Full accessibility audit remains open.
- **Changelog:** Added a verified contrast preset for the status panel only.

**Next check:** Audit focus, semantics, text sizing and other routes separately.

### Reduced-motion task view

`presentation-reduced-motion-not-paused-job` · **isolated** · receipts: `reducedMotionApplied` + `taskObserverRemainedActive`

**Before (hold):** Turning off animation pauses the job.

**Claim boundary:** The preference stops decorative motion, not processing.

- **Owner:** The animation stopped. The task kept running in the test.
- **Client:** Reduced Motion removes the spinning effect without stopping your task.
- **Developer:** The media preference changed only the visual layer; the task observer stayed active.
- **Executive:** Animation reduced; processing unaffected in testing.
- **Changelog:** Disabled decorative motion without pausing the task.

**Next check:** Look at the recorded task status before reporting completion.

### Status labels alongside indicators

`presentation-status-label-not-color-alone` · **isolated** · receipts: `statusTextObserved` + `stateValueUnchanged`

**Before (hold):** The project succeeded because the label is green.

**Claim boundary:** A label adds a readable status cue; appearance cannot establish success.

- **Owner:** The badge has a readable text label. The task record still decides what status to show.
- **Client:** You can read the status without telling colors apart.
- **Developer:** The rendered badge exposes the existing state as text alongside its visual token.
- **Executive:** Status no longer relies on color in the tested badge; completion is separate.
- **Changelog:** Added text labels to status indicators without changing task states.

**Next check:** Check completion in the exact task record.

### Keyboard disclosure path

`presentation-keyboard-path-not-all-input` · **isolated** · receipts: `keyboardToggleObserved` + `coverageLimitedToKeyboard`

**Before (hold):** Every input method is supported now.

**Claim boundary:** One keyboard test establishes that path only.

- **Owner:** Keyboard users could open and close this guide in the fixture. Other input routes weren’t checked.
- **Client:** In the tested guide, you can open and close the details with the keyboard.
- **Developer:** Focus and native keyboard activation worked on the tested disclosure; assistive-tech behavior was not measured.
- **Executive:** One keyboard path passed. Broader input coverage is open.
- **Changelog:** Verified keyboard operation for the guide disclosure.

**Next check:** Validate screen reader and touch paths on their own.

### Translated pickup screen

`presentation-translated-units-stable` · **isolated** · receipts: `localeTextRendered` + `durationValueAndUnitPreserved`

**Before (hold):** The translation shortened the pickup interval.

**Claim boundary:** Locale changes labels, not the stored duration or its unit.

- **Owner:** The pickup wording changed language. The recorded time stayed the same.
- **Client:** The pickup instructions read in the selected language and keep the same time limit.
- **Developer:** The locale renderer preserved both the value and minutes unit from the duration record.
- **Executive:** Localized pickup text with unchanged duration.
- **Changelog:** Translated the pickup labels without altering time limits.

**Next check:** Review language quality and compare the rendered duration to the record.

### Audience selection on a shared device

`presentation-selected-audience-no-inheritance` · **isolated** · receipts: `viewerScopeSwitched` + `isolatedAudienceCacheVerified`

**Before (hold):** The new view can reuse the last viewer’s internal details.

**Claim boundary:** Explicit audience selection cannot inherit another audience’s cached summary.

- **Owner:** The new viewer gets the selected version, not the previous viewer’s details.
- **Client:** Changing to your view no longer carries over someone else’s notes.
- **Developer:** The fixture isolated cached renders by selected audience and viewer scope.
- **Executive:** Cross-viewer carryover blocked in the fixture.
- **Changelog:** Stopped cached summaries from following a prior viewer.

**Next check:** Check audience scope again on every viewer change.

### Private editorial workspace

`presentation-private-edit-no-public-proof` · **isolated** · receipts: `privateDraftSaved` + `publicRenderingNotVerified`

**Before (hold):** Saving edits proves that the public page changed.

**Claim boundary:** Private edit persistence is not proof of publication or a signed-out view.

- **Owner:** The revised wording is saved privately. There’s no proof the public page changed.
- **Client:** The new wording is still a draft; it hasn’t been verified on the public page.
- **Developer:** The editor saved a scoped draft record without a matching public render receipt.
- **Executive:** Private edit saved; publication unverified.
- **Changelog:** Saved draft wording without claiming a public update.

**Next check:** Check an approved public rendering separately.

### Public proof card with hidden editorial notes

`presentation-public-artifact-no-narration` · **isolated** · receipts: `signedOutProofRendered` + `privateNotesOmitted`

**Before (hold):** The public link exposes the internal editorial notes too.

**Claim boundary:** Viewing a public artifact does not authorize access to private source notes.

- **Owner:** The public card displayed with the editorial notes absent in the signed-out fixture.
- **Client:** The share card shows the public update, not the internal notes.
- **Developer:** The signed-out projection rendered the public artifact while omitting private note fields.
- **Executive:** Public card and restricted notes remained separate in testing.
- **Changelog:** Kept private editorial notes out of the public card.

**Next check:** Reopen the public card signed out before distributing its link.

### Audience-specific next-step wording

`presentation-client-next-step-no-owner-action` · **isolated** · receipts: `clientReviewLabelRendered` + `ownerApprovalGateUnchanged`

**Before (hold):** The client got approval rights from the new next step.

**Claim boundary:** Client instructions can describe reviewing without conferring the owner’s approval authority.

- **Owner:** Clients are told where to review; only the existing approver can approve.
- **Client:** Review the draft and share feedback; this view does not let you approve it.
- **Developer:** The presentation label changed from approval to feedback for clients; the role gate remained unchanged.
- **Executive:** Clearer client handoff; approval authority unchanged.
- **Changelog:** Separated client feedback instructions from owner approval.

**Next check:** Compare both audiences against the same authorization policy.

### Executive impact line

`presentation-hypothesis-not-metric` · **isolated** · receipts: `fixtureRouteObserved` + `supportImpactNotMeasured`

**Before (hold):** The new presentation cut support tickets.

**Claim boundary:** A plausible benefit without measured outcome is a hypothesis, not lift.

- **Owner:** The new layout may reduce confusion, but we haven’t measured support demand.
- **Client:** The new layout makes the route clearer in the test. We don’t yet know whether it reduces support requests.
- **Developer:** Recorded the test observation separately from an unmeasured support-volume hypothesis.
- **Executive:** Potential support benefit; no measured reduction.
- **Changelog:** Clarified the route without claiming a support-volume change.

**Next check:** Compare equivalent measured cohorts before claiming improvement.

### Print preset for a status brief

`presentation-print-view-no-data-export` · **isolated** · receipts: `printPresetRendered` + `workspaceRecordsExcluded`

**Before (hold):** Printing the brief exports the full workspace.

**Claim boundary:** A print preset changes presentation and cannot widen record scope.

- **Owner:** The print view contains the brief only, not the workspace behind it.
- **Client:** You can print the summary without exporting workspace records.
- **Developer:** The print projection included the permitted brief fields and excluded workspace records.
- **Executive:** Print layout verified; no workspace export.
- **Changelog:** Added a print layout limited to the current brief.

**Next check:** Inspect the output against the allowed brief fields before sharing.
