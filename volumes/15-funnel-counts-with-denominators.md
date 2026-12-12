# DGI Volume 15 · Funnel Counts with Denominators

**Six fictional scenarios and 30 curated audience explanations.** This is an offline developer reference, not a deployed feature.

Activity is not paid conversion. An outcome brief requires complete observation, known attribution, deduplicated counts and strictly bounded stages.

## What to capture

Report time windows and distinct eligible cohorts. Do not subtract traffic or add outcomes across incompatible cohorts. Label Gmail Sent, delivery, replies, meetings, paid starts, and cleared cash independently. A missing receipt remains unknown, not zero.

## How to wire it

1. Identify the exact claim, release, environment and audience. Resolve authorization and source receipts before constructing evidence for the renderer. Do not attach a nearby screenshot or a different environment's receipt.
2. Put only the verified, minimum evidence fields in the offline snapshot. An unknown state does not satisfy a check.
3. Run the scoped gate for Volume 15. Its `ready` status qualifies the exact claim only. It is not permission to send, publish, update a database or change access. A hold produces a concrete next check.
4. Select an audience style from the explanation library. Use these samples to review copy quality and boundaries, not as literal updates about real records. Keep changes pinned to the exact evidence, content version and authorized audience.
5. If evidence later contradicts an earlier brief, use Volume 13's correction process. Keep the superseding proof; don't rewrite the original receipt.

**Pilot metrics.** Report each numerator and denominator, missing outcome receipts, duplicate IDs removed, and unassigned outcomes. Show unknowns separately rather than silently excluding them.

**Reference implementation.** `council/scoped-evidence-gates.mjs` returns the readiness decision and reason codes. Authenticating senders, enforcing permissions, collecting evidence, and distributing anything are outside this implementation. Test the reference with `node --test tests/check-dgi-2026-014-018.mjs`.

## Explanation library

### verified same cohort

Eighty eligible prospects produced four qualified replies and one cleared payment. **Reference decision:** `ready`. **Next check:** Report the result as one cleared payment out of 80 eligible prospects.

- **Owner:** The scoped claim can proceed for verified same cohort. Report the result as one cleared payment out of 80 eligible prospects.
- **Client:** This part of the update was verified: Eighty eligible prospects produced four qualified replies and one cleared payment.
- **Developer:** Pin evidence for `verified-same-cohort` to the release manifest before generating fresh copy. Report the result as one cleared payment out of 80 eligible prospects.
- **Executive:** A scoped verification passed: Eighty eligible prospects produced four qualified replies and one cleared payment. Do not infer broader rollout.
- **Changelog:** Verified scope: Eighty eligible prospects produced four qualified replies and one cleared payment.

### clicks only

A dashboard records QR visits but has no reply or outcome ledger. **Reference decision:** `hold`. **Next check:** Attach the qualifying-reply and payment ledgers before quoting a conversion.

- **Owner:** Hold the clicks only claim for review. Attach the qualifying-reply and payment ledgers before quoting a conversion.
- **Client:** We’re not ready to confirm this part of the update. A dashboard records QR visits but has no reply or outcome ledger.
- **Developer:** Keep `clicks-only` out of eligible release claims until new evidence passes. Attach the qualifying-reply and payment ledgers before quoting a conversion.
- **Executive:** No readiness claim for this item: A dashboard records QR visits but has no reply or outcome ledger. Review the gap before distribution.
- **Changelog:** Pending verification: clicks only. Attach the qualifying-reply and payment ledgers before quoting a conversion.

### same contact twice

Identical recipients were counted once per email rather than once per cohort. **Reference decision:** `hold`. **Next check:** Deduplicate prospect IDs before publishing person-level rates.

- **Owner:** Hold the same contact twice claim for review. Deduplicate prospect IDs before publishing person-level rates.
- **Client:** We’re not ready to confirm this part of the update. Identical recipients were counted once per email rather than once per cohort.
- **Developer:** Keep `same-contact-twice` out of eligible release claims until new evidence passes. Deduplicate prospect IDs before publishing person-level rates.
- **Executive:** No readiness claim for this item: Identical recipients were counted once per email rather than once per cohort. Review the gap before distribution.
- **Changelog:** Pending verification: same contact twice. Deduplicate prospect IDs before publishing person-level rates.

### outside window

Several payments are attributed to a prior campaign cohort. **Reference decision:** `hold`. **Next check:** Reconcile acquisition and payment scope before attributing outcomes.

- **Owner:** Hold the outside window claim for review. Reconcile acquisition and payment scope before attributing outcomes.
- **Client:** We’re not ready to confirm this part of the update. Several payments are attributed to a prior campaign cohort.
- **Developer:** Keep `outside-window` out of eligible release claims until new evidence passes. Reconcile acquisition and payment scope before attributing outcomes.
- **Executive:** No readiness claim for this item: Several payments are attributed to a prior campaign cohort. Review the gap before distribution.
- **Changelog:** Pending verification: outside window. Reconcile acquisition and payment scope before attributing outcomes.

### more cleared than paid

The summary exposes more cleared transactions than attributed paid starts. **Reference decision:** `hold`. **Next check:** Investigate missing joins or duplicate payout receipts.

- **Owner:** Hold the more cleared than paid claim for review. Investigate missing joins or duplicate payout receipts.
- **Client:** We’re not ready to confirm this part of the update. The summary exposes more cleared transactions than attributed paid starts.
- **Developer:** Keep `more-cleared-than-paid` out of eligible release claims until new evidence passes. Investigate missing joins or duplicate payout receipts.
- **Executive:** No readiness claim for this item: The summary exposes more cleared transactions than attributed paid starts. Review the gap before distribution.
- **Changelog:** Pending verification: more cleared than paid. Investigate missing joins or duplicate payout receipts.

### true zero

Exact cohort was observed; no eligible prospect replied, attended, paid or cleared. **Reference decision:** `ready`. **Next check:** Report verified zero outcomes; do not claim missing observations.

- **Owner:** The scoped claim can proceed for true zero. Report verified zero outcomes; do not claim missing observations.
- **Client:** This part of the update was verified: Exact cohort was observed; no eligible prospect replied, attended, paid or cleared.
- **Developer:** Pin evidence for `true-zero` to the release manifest before generating fresh copy. Report verified zero outcomes; do not claim missing observations.
- **Executive:** A scoped verification passed: Exact cohort was observed; no eligible prospect replied, attended, paid or cleared. Do not infer broader rollout.
- **Changelog:** Verified scope: Exact cohort was observed; no eligible prospect replied, attended, paid or cleared.
