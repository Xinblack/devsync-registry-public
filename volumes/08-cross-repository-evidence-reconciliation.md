# DGI Volume 08: Cross-Repository Evidence Reconciliation

These examples are fictional and designed for DevBrief’s deterministic explanation library. Twelve cases, five voices each. Nothing here reports a real incident, grants access, or publishes a release.

An initiative groups work; it does not merge the facts about that work. A multi-repository update needs its own receipt for each prerequisite, with a named repository, immutable revision, subject, environment, and evidence type. An aggregate verdict is a new conclusion, not a relabeling of the strongest individual result.

## How to reconcile without widening the claim

1. **Name the audience and claim first.** “Available on our public kiosk” needs a different subject and environment than “build output exists.” Capture the component graph before reviewing a combined claim; identify required and optional nodes. A group label, release name, or issue number is not a join key.
2. **Build a separate lane for each member.** Use repository, immutable revision, environment, subject, and evidence type as the minimum receipt key. Real adapters must bind mutable aliases to immutable fingerprints, record source authority, and carry audience/disclosure class. Example revision labels below are synthetic aliases, not production identifiers.
3. **Resolve apparent contradictions explicitly.** Different revision, environment, subject, or cohort: keep both facts. Same exact scope with contradictory verified dispositions: hold and identify the exact authority that must resolve the contradiction. A newer note does not replace a more authoritative record merely because it is newer. Count independent sources by lineage, not by display location.
4. **Be explicit about negatives.** A positive receipt that an authorized ledger has no record is evidence about that ledger, not proof of a missing real-world event. A policy denial confirms denial for that audience, not global off status. A failed job with an exact receipt is a known failure, not merely a missing job.
5. **Keep private material out of explanatory inputs.** “Status-only” is an allowlisted disposition, not permission to attach a source, quote a private log, share a repository name, or reuse a credential. When no approved disposition exists, hold the candidate without echoing the source.
6. **Write a bounded note and one next action.** Style can change emphasis, not the number of verified components, the safety gate, or the result. A limited summary may be ready for review even though the umbrella claim remains held. A draft explanation is never a publication instruction.

## Machine-readable contract

Each case declares source scopes separately. The reference test joins normalized, verified receipts against those exact source scopes, then emits a narrowly scoped synthetic reconciliation packet consumable by the existing explanation router. It is a fixture helper, not a real adapter, authentication scheme, or API. “Confirmed” means a positively recorded observation *of the specified fact*, which may itself be a bounded negative such as “candidate gate failure recorded.” Reversed/newer inputs with different keys cannot override the matched receipt. Same-key contradictory status, unknown disclosure, or any raw payload at the demonstration boundary blocks routing. No network, provider calls, real customer content, or automatic publication.

Run: `node --test tests/check-dgi-2026-008.mjs`.

## Examples

### 1. A museum's audio-guide initiative

Pattern: `shared-goal-split-release` · comparison environment: `public`

**Before (hold):** The audio guide is live end to end.

**Boundary:** Two repositories can share an initiative without sharing rollout state.

**Required source receipts:**
- `captionPublic`: caption-catalog / caption-b / public / caption page (public-safe)
- `playerPreviewOnly`: gallery-player / player-c / preview / audio player (public-safe)

- **owner:** The caption update is public. The revised player is still in preview.
- **client:** You can read the updated captions; the new player isn’t publicly available yet.
- **developer:** The caption route and preview player resolve to distinct release records; no end-to-end public join was observed.
- **executive:** One of two components is public; hold the bundled launch claim.
- **changelog:** Published revised captions; player changes remain in preview.

**Next:** Check the public playback path against the exact player and caption releases.

### 2. Updated trail reservation calendar

Pattern: `old-green-new-failure` · comparison environment: `ci`

**Before (hold):** The new calendar revision passed.

**Boundary:** A passing check on the old revision cannot clear a failure on the candidate.

**Required source receipts:**
- `oldGatePassed`: trail-calendar / calendar-a / ci / calendar gate (public-safe)
- `candidateGateFailureRecorded`: trail-calendar / calendar-b / ci / calendar gate (public-safe)

- **owner:** The previous calendar passed; the new revision failed its check.
- **client:** The earlier calendar test doesn’t clear this update for release.
- **developer:** The base check is green; the same gate on the candidate is red. Their revision keys differ.
- **executive:** The candidate gate failed; earlier successful evidence cannot override it.
- **changelog:** Recorded a failed gate on the new calendar revision.

**Next:** Inspect the failed candidate job and rerun it on the same revision.

### 3. Library hours signage service

Pattern: `deployment-alias-disagrees` · comparison environment: `public`

**Before (hold):** The displayed hours are from the new release.

**Boundary:** An available artifact is independent of the version selected by its public alias.

**Required source receipts:**
- `newBuildExists`: signage-artifacts / sign-b / artifact / signage artifact (public-safe)
- `canonicalServesPredecessor`: library-sign / sign-a / public / public alias (public-safe)

- **owner:** The new signage build exists, but the public link still serves the previous build.
- **client:** The public sign still shows the old version. The updated one hasn’t reached that link.
- **developer:** The candidate artifact is retrievable; the canonical host fingerprint resolves to its predecessor.
- **executive:** Candidate exists; no public cutover observed.
- **changelog:** Verified the public signage link still resolves to the prior version.

**Next:** Confirm the public hostname serves the candidate fingerprint before announcing the new hours.

### 4. Warehouse label layout

Pattern: `different-flags-same-build` · comparison environment: `public`

**Before (hold):** Everyone has the new label layout.

**Boundary:** Matching build fingerprints do not establish matching feature eligibility.

**Required source receipts:**
- `pilotLayoutVisible`: label-editor / label-b / public / pilot layout (public-safe)
- `standardLayoutUnchanged`: label-editor / label-b / public / default layout (public-safe)

- **owner:** The same build serves both groups; only the pilot sees the new label layout.
- **client:** If your workspace is in the pilot, the new layout is available. Other workspaces still see the current one.
- **developer:** Both cohorts report the same build; their effective feature flags produce different layouts.
- **executive:** Build rolled out; feature exposure remains pilot-only.
- **changelog:** Enabled the new label layout for the pilot cohort only.

**Next:** Verify release coverage only for approved role and cohort combinations.

### 5. Fictional print-job service

Pattern: `rollback-service-not-data` · comparison environment: `staging`

**Before (hold):** The rollback restored every print-job field.

**Boundary:** Service rollback and database restoration are separate operations.

**Required source receipts:**
- `serviceRevisionReverted`: print-worker / worker-a / staging / service runtime (public-safe)
- `changedFieldsPersist`: print-store / data-b / staging / job fields (public-safe)

- **owner:** The older service version is running again; the changed fields have not been restored.
- **client:** Printing is back on the prior software version. Historical field restoration has not been confirmed.
- **developer:** The service revision reverted; the post-rollback data comparison still shows the new field state.
- **executive:** Service reversal verified; data recovery unresolved.
- **changelog:** Reverted the print service without claiming record restoration.

**Next:** Compare affected fields to an approved backup using a separate recovery check.

### 6. Public gallery finder and staff inventory

Pattern: `same-issue-two-symptoms` · comparison environment: `isolated`

**Before (hold):** The search fix resolved both reported problems.

**Boundary:** One issue thread can contain two independent symptoms whose tests do not substitute.

**Required source receipts:**
- `galleryCheckPassed`: gallery-finder / search-b / isolated / public lookup (public-safe)
- `staffSymptomReproduced`: inventory-desk / stock-a / isolated / staff lookup (public-safe)

- **owner:** The gallery search improved in testing. The staff inventory symptom still reproduces.
- **client:** The public search fix passed its check; staff still need a separate inventory fix.
- **developer:** The two reported symptoms map to separate subject keys. Search passed; staff stock lookup still reproduces.
- **executive:** One defect closed in the fixture; one remains open.
- **changelog:** Fixed gallery search; staff inventory lookup remains open.

**Next:** Repeat the staff inventory check separately from the public gallery search.

### 7. Community program catalog and kiosk

Pattern: `schema-producer-consumer-split` · comparison environment: `staging`

**Before (hold):** The new program format works on every kiosk.

**Boundary:** An upstream schema check does not prove a downstream reader accepts the new shape.

**Required source receipts:**
- `producerShapeValid`: program-catalog / payload-b / staging / producer validation (public-safe)
- `legacyReaderRejected`: foyer-kiosk / reader-a / staging / consumer validation (public-safe)

- **owner:** The new catalog format passed validation; the older kiosk still rejects it in staging.
- **client:** The catalog update isn’t ready for the older kiosks yet.
- **developer:** The catalog producer validates the new shape, but the older consumer rejects the compatibility fixture.
- **executive:** Producer ready; compatibility blocks a combined release.
- **changelog:** Validated catalog producer format; older kiosk compatibility remains blocked.

**Next:** Test the exact published catalog payload against the old kiosk reader before enabling it.

### 8. Anonymous public equipment report

Pattern: `reporting-denial-not-feature-off` · comparison environment: `public`

**Before (hold):** Reports are off for everyone.

**Boundary:** A denied reader result cannot describe the service or confirm another reader's access.

**Required source receipts:**
- `viewerDenialObserved`: equipment-report / report-b / public / current viewer (public-safe)
- `aggregateUnavailable`: equipment-report / report-b / public / aggregate clearance (public-safe)

- **owner:** This viewer could not open the report. That does not show whether reports are disabled.
- **client:** This view can’t open the report. Other accounts’ status wasn’t checked.
- **developer:** The available response establishes denial for this viewer role only; no authorized cross-role comparison is available.
- **executive:** One viewer is denied; global availability remains unknown.
- **changelog:** Documented a viewer-scoped denial without asserting global status.

**Next:** Use only an authorized aggregate or disclose no further scope.

### 9. Regional schedules directory

Pattern: `private-receipt-does-not-travel` · comparison environment: `public`

**Before (hold):** Share the private attachment to prove the schedule.

**Boundary:** Authority to view evidence does not imply authority to publish or forward it.

**Required source receipts:**
- `publicCardVisible`: schedule-directory / card-b / public / public card (public-safe)
- `sourcePublicationNotApproved`: publication-desk / policy-a / restricted / source clearance disposition (status-only)

- **owner:** The public schedule card is visible. I can’t confirm its private source for public use.
- **client:** The schedule card can be shared, but the material behind it isn’t approved for sharing.
- **developer:** The public card and publication clearance are separate; only the public card’s visibility is confirmed.
- **executive:** Public card verified; underlying evidence excluded from the public brief.
- **changelog:** Confirmed the public schedule card without disclosing source evidence.

**Next:** Request an authorized public artifact; never copy underlying private content.

### 10. Seasonal park access summary

Pattern: `newer-report-lower-authority` · comparison environment: `public`

**Before (hold):** The newest note proves all gates are open.

**Boundary:** Event recency cannot substitute for source authority and exact scope.

**Required source receipts:**
- `advisoryUnverified`: park-advisory / memo-b / public / west entrance (public-safe)
- `eastGateConfirmed`: park-status / record-a / public / east entrance (public-safe)

- **owner:** The newer note mentions reopening; the verified status still confirms only the east entrance.
- **client:** The east entrance is the only gate confirmed open in this report.
- **developer:** The later memo is unverified for the named west gate; the verified record identifies only the east gate.
- **executive:** East entrance confirmed; full opening remains unverified.
- **changelog:** Kept west gate status unconfirmed despite a newer advisory.

**Next:** Collect a verified gate-status receipt for the exact park and reporting window.

### 11. Utility outage two-panel recap

Pattern: `copied-evidence-not-independent` · comparison environment: `isolated`

**Before (hold):** Two reports independently confirmed the recovery.

**Boundary:** Rendered copies of a single observation cannot satisfy an independent-source requirement.

**Required source receipts:**
- `firstPanelLinked`: utility-recap / recap-a / isolated / first panel lineage (public-safe)
- `secondPanelSameLineage`: utility-recap / recap-a / isolated / second panel lineage (public-safe)

- **owner:** Two panels show the recovery note, but both cite the same observation.
- **client:** You’re seeing one recovery report in two places, not two independent confirmations.
- **developer:** Both views resolve to the same lineage key; source count is one.
- **executive:** One independent observation; corroboration remains outstanding.
- **changelog:** Counted two copies of the outage receipt as one source.

**Next:** Obtain a separately sourced observation rather than another view of the same record.

### 12. Neighborhood equipment exchange launch

Pattern: `aggregate-guarded-by-missing-member` · comparison environment: `staging`

**Before (hold):** All three exchange channels are ready.

**Boundary:** One unverified required component prevents an all-ready aggregate, even when its neighbors passed.

**Required source receipts:**
- `webAndKioskVerified`: exchange-review / candidate-a / staging / web and kiosk checks (public-safe)
- `feedReceiptMissing`: exchange-review / candidate-a / staging / partner evidence ledger (public-safe)

- **owner:** The web and kiosk checks passed in staging. The partner feed hasn’t been verified.
- **client:** The web and kiosk tests passed. There’s no test result for the partner feed yet.
- **developer:** The release snapshot has matching receipts for two required members; the feed member lacks a staging result.
- **executive:** Two required channels verified; bundled readiness stays open.
- **changelog:** Verified web and kiosk staging; left partner feed readiness open.

**Next:** Verify the third channel on its candidate revision before promoting the initiative summary.
