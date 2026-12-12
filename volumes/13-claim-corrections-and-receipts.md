# DGI Volume 13 · Correct the Brief, Keep the Receipt

**12 fictional cases, 60 audience-specific explanations.** Volume 12 tracks what shipped. Volume 13 handles the next question: when evidence changes, what must be corrected, and who may receive it?

An unsupported sentence in a draft is cheap to replace. The same sentence in a public page or delivered update can require a reviewed correction. Treat those as different tasks. Removing a public sentence is not evidence that an earlier recipient saw the replacement.

## Operating contract

| Gate | Deterministic rule |
|---|---|
| Scope | Match workspace, release, claim, surface, recipient cohort, original ID, and original digest. None of these can be supplied by an arbitrary draft. |
| Evidence | An authorized record supports or retracts the original claim. Missing evidence is not proof of falsehood. Same-sequence forks hold for human review. |
| Exposure | A draft never implies public publication. A hosted page never implies an identified recipient saw it. An accepted provider send is not proof of delivery. |
| Correction | Recommend replacing a draft, preparing a hosted correction, or preparing a narrow recipient correction. The projection never sends, publishes, recalls, or changes permissions. |
| Acknowledgment | Exact evidence and exposure IDs must match the current decision. A newer exposure or retraction reopens review. Delivery evidence cannot silently regress to draft-only. |
| Current access | Stop before reading the projection when the recipient scope is revoked. Filter unauthorized entries before query, ranking, rendering, cache, or metrics. |

## Build sequence

1. Persist the original exact bytes or canonical digest and an immutable, authorized release/claim key. Keep unknown surfaces unknown rather than attaching nearby evidence.
2. Store verified evidence and exposure events as append-only records. Upstream must use authenticated service events or documented human attestations, and track public hosting separately from recipient delivery. For a retained public record, link the replacement to the old receipt; keep a redacted audit trail when policy permits.
3. Run the zero-provider projection. Only investigate missing or conflicting inputs and approve the narrow next action. Do not publish canned public examples as real corrections.
4. Bind any reviewed outbound correction to exact copy, channel, audience, evidence and exposure IDs. Recheck authorization immediately before distribution, use an idempotency key for the delivery attempt, and preserve the original timestamp rather than rewriting history. Posting to a page does not authorize emailing anyone.
5. Invalidate caches when the active scoped evidence or exposure changes, or when authorization changes. Use a transaction or compare-and-swap at final write time. Separate the acknowledgement of a correction from proof that the correction reached its intended audience.
6. Pilot in shadow mode. Report held / proposed / corrected counts with denominators, scope-mismatch rate, duplicate or overbroad corrections, and number of provider calls per approved draft. Require zero unapproved dispatches and zero cross-audience disclosures before adding publishing surfaces.

The reference receives a preverified, access-filtered snapshot; it does not implement auth, persistence, signature verification, sequencer recovery, revocation, publication, or a sending service. A simulated council recommendation is not sign-off. All examples and identities are synthetic.

Run: `node --test tests/check-dgi-2026-013.mjs`.

## Explanation library

### approval before publish

Draft described a signup as live based on merge only. **Decision:** `replace-draft`. **Next check:** Check signed-out hosted signup before calling it live.

- **Owner:** Replace the unpublished draft; signup is merged but not verified.
- **Client:** The new signup isn’t ready to announce.
- **Developer:** Invalidate the pending signup brief and retain its draft receipt.
- **Executive:** No client correction is needed; the unsupported claim stayed in draft.
- **Changelog:** Unreleased: signup still needs hosted verification.

### hosted card withdrawal

Public release card called a pilot available after access was paused. **Decision:** `propose-hosted-correction`. **Next check:** Confirm the corrected text appears on the same public card.

- **Owner:** Review a correction for the public pilot card; access is paused.
- **Client:** The pilot is paused. Don’t use the earlier availability notice.
- **Developer:** Prepare a new version for the card; retain the original publication receipt.
- **Executive:** A public availability claim needs a scoped correction.
- **Changelog:** Correction pending: pilot access paused.

### sent quote follow ups

An email claimed follow-ups were extra; they count toward the cap. **Decision:** `propose-recipient-correction`. **Next check:** Review addressed recipients and exact approved replacement wording.

- **Owner:** Draft a correction for recipients of the affected quote only.
- **Client:** Follow-ups count toward the campaign total; they aren’t additional sends.
- **Developer:** Pin the next draft to the quoted copy digest and exact send receipt.
- **Executive:** Correct a scope error with the affected quote recipients.
- **Changelog:** Correction pending: campaign cap includes follow-ups.

### sent not delivered

A brief asserts delivery from an accepted send, but distribution is uncertain. **Decision:** `hold-distribution-unknown`. **Next check:** Reconcile send records before proposing recipient outreach.

- **Owner:** Find which version actually went out before drafting a recall.
- **Client:** We can’t yet confirm that the earlier notice reached you.
- **Developer:** Resolve the exact egress receipt rather than assuming inbox delivery.
- **Executive:** Recipient impact remains unknown; no correction was sent.
- **Changelog:** Distribution unverified; claim held.

### receipt mismatch

A correction receipt refers to a different revision of a checkout announcement. **Decision:** `hold-distribution-unknown`. **Next check:** Find an exposure receipt tied to the exact checkout brief.

- **Owner:** Keep the previous version separate until its distribution is known.
- **Client:** The checkout note under review hasn’t been tied to a sent update.
- **Developer:** Reject the mismatched copy digest and locate a matching exposure record.
- **Executive:** No evidence yet links the disputed checkout claim to an audience.
- **Changelog:** Checkout correction held: version mismatch.

### evidence fork

Two distinct review events occupy the same sequence in a migration ledger. **Decision:** `hold-conflict`. **Next check:** Ask an accountable reviewer to reconcile the source ledger.

- **Owner:** The migration receipts disagree. Hold the correction while the ledger is reviewed.
- **Client:** We’re checking the records before confirming the migration status.
- **Developer:** Resolve the duplicate evidence sequence; a majority vote cannot pick a winner.
- **Executive:** Conflicting evidence blocks any migration status update.
- **Changelog:** Migration explanation held pending reconciliation.

### recipient revoked

The old weekly report recipient lost permission before a correction was considered. **Decision:** `hold-access`. **Next check:** Re-verify the audience with an authorized owner before any distribution.

- **Owner:** Do not resend the restricted report or its correction.
- **Client:** An authorized workspace owner can review current report access.
- **Developer:** Stop before reading claim history when the current scope is revoked.
- **Executive:** No redistribution of the former workspace summary.
- **Changelog:** Correction withheld under current access rules.

### ack exact

A product-count correction is already acknowledged for the exact evidence and exposure pair. **Decision:** `already-corrected`. **Next check:** Keep the approved correction receipt; do not create a duplicate.

- **Owner:** Keep the existing correction; this exact version has already been handled.
- **Client:** Use the corrected product count already shared for this update.
- **Developer:** Match the acknowledgement to the evidence and exposure event IDs.
- **Executive:** No additional client correction is needed for this version.
- **Changelog:** Corrected product-count notice recorded.

### ack stale

The earlier export correction was reviewed, but a newer delivery receipt covers another copy of the same brief. **Decision:** `propose-recipient-correction`. **Next check:** Verify the latest delivery receipt before preparing a new correction draft.

- **Owner:** Reopen the export notice review; the old acknowledgement doesn’t cover the newer exposure.
- **Client:** We’re checking which copy of the export notice reached your team.
- **Developer:** Compare the newest exposure event ID with the older acknowledged pair.
- **Executive:** Previous correction does not close the newly verified exposure.
- **Changelog:** Export notice correction review reopened.

### healthy after review

An offline review verifies the original staging description as accurately qualified. **Decision:** `keep`. **Next check:** Keep the existing qualified staging wording; do not promote it to production.

- **Owner:** The report already limits its claim to staging.
- **Client:** The update was checked in staging, not production.
- **Developer:** Use the verified staging receipt and preserve its environment label.
- **Executive:** No correction required; production readiness remains a separate question.
- **Changelog:** Staging verification wording retained.

### missing proof

A reviewer flagged an uptime percentage but supplied no evidence object. **Decision:** `hold-proof`. **Next check:** Request the source uptime window and metric definition.

- **Owner:** Hold the uptime update until the reviewer supplies evidence.
- **Client:** There’s no revised uptime figure to share yet.
- **Developer:** Require a verified evidence record pinned to the original claim.
- **Executive:** Unsubstantiated challenge does not establish a corrected figure.
- **Changelog:** Uptime correction held pending evidence.

### cross surface

An internal dashboard receipt is presented as proof a public status card was exposed. **Decision:** `hold-distribution-unknown`. **Next check:** Get public status-card exposure history for this audience and version.

- **Owner:** The internal dashboard isn’t proof that the public card was seen.
- **Client:** We’re checking the public notice separately from internal reporting.
- **Developer:** Ignore the internal surface receipt when projecting public card exposure.
- **Executive:** Customer impact has not been established from internal records.
- **Changelog:** Public status-card distribution still unverified.
