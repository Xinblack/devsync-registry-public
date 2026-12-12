# DGI Volume 14 · Reconcile Restored Data

**Six fictional scenarios and 30 curated audience explanations.** This is an offline developer reference, not a deployed feature.

A recovered system is not necessarily a recovered dataset. A restoration claim requires a complete source scope, row identity checks, totals, protected-scope isolation, and separate read/write checks.

## What to capture

Match source and target using stable identifiers; a count match can mask substitution. Compare signed totals in the same units and window. Record duplicate suppression separately from missing records. Restore evidence cannot substitute for a production migration receipt.

## How to wire it

1. Identify the exact claim, release, environment and audience. Resolve authorization and source receipts before constructing evidence for the renderer. Do not attach a nearby screenshot or a different environment's receipt.
2. Put only the verified, minimum evidence fields in the offline snapshot. An unknown state does not satisfy a check.
3. Run the scoped gate for Volume 14. Its `ready` status qualifies the exact claim only. It is not permission to send, publish, update a database or change access. A hold produces a concrete next check.
4. Select an audience style from the explanation library. Use these samples to review copy quality and boundaries, not as literal updates about real records. Keep changes pinned to the exact evidence, content version and authorized audience.
5. If evidence later contradicts an earlier brief, use Volume 13's correction process. Keep the superseding proof; don't rewrite the original receipt.

**Pilot metrics.** Count scoped source/target rows, mismatches by key, duplicate retries, and source windows left unverified. Show unknowns separately rather than silently excluding them.

**Reference implementation.** `council/scoped-evidence-gates.mjs` returns the readiness decision and reason codes. Authenticating senders, enforcing permissions, collecting evidence, and distributing anything are outside this implementation. Test the reference with `node --test tests/check-dgi-2026-014-018.mjs`.

## Explanation library

### restored

All expected rows, identifiers, totals and read receipts match. **Reference decision:** `ready`. **Next check:** Keep the reconciliation receipt for the scoped import.

- **Owner:** The scoped claim can proceed for restored. Keep the reconciliation receipt for the scoped import.
- **Client:** This part of the update was verified: All expected rows, identifiers, totals and read receipts match.
- **Developer:** Pin evidence for `restored` to the release manifest before generating fresh copy. Keep the reconciliation receipt for the scoped import.
- **Executive:** A scoped verification passed: All expected rows, identifiers, totals and read receipts match. Do not infer broader rollout.
- **Changelog:** Verified scope: All expected rows, identifiers, totals and read receipts match.

### same count wrong identities

The restored collection has the right count but a substituted customer key. **Reference decision:** `hold`. **Next check:** Compare the one unmatched source key without exporting customer records.

- **Owner:** Hold the same count wrong identities claim for review. Compare the one unmatched source key without exporting customer records.
- **Client:** We’re not ready to confirm this part of the update. The restored collection has the right count but a substituted customer key.
- **Developer:** Keep `same-count-wrong-identities` out of eligible release claims until new evidence passes. Compare the one unmatched source key without exporting customer records.
- **Executive:** No readiness claim for this item: The restored collection has the right count but a substituted customer key. Review the gap before distribution.
- **Changelog:** Pending verification: same count wrong identities. Compare the one unmatched source key without exporting customer records.

### same rows wrong money

Rows match; target totals differ by one currency unit. **Reference decision:** `hold`. **Next check:** Reconcile in integer minor units before releasing reports.

- **Owner:** Hold the same rows wrong money claim for review. Reconcile in integer minor units before releasing reports.
- **Client:** We’re not ready to confirm this part of the update. Rows match; target totals differ by one currency unit.
- **Developer:** Keep `same-rows-wrong-money` out of eligible release claims until new evidence passes. Reconcile in integer minor units before releasing reports.
- **Executive:** No readiness claim for this item: Rows match; target totals differ by one currency unit. Review the gap before distribution.
- **Changelog:** Pending verification: same rows wrong money. Reconcile in integer minor units before releasing reports.

### partial source

The source extract covers only part of the approved window. **Reference decision:** `hold`. **Next check:** Obtain the missing source partition and rerun the matched-window check.

- **Owner:** Hold the partial source claim for review. Obtain the missing source partition and rerun the matched-window check.
- **Client:** We’re not ready to confirm this part of the update. The source extract covers only part of the approved window.
- **Developer:** Keep `partial-source` out of eligible release claims until new evidence passes. Obtain the missing source partition and rerun the matched-window check.
- **Executive:** No readiness claim for this item: The source extract covers only part of the approved window. Review the gap before distribution.
- **Changelog:** Pending verification: partial source. Obtain the missing source partition and rerun the matched-window check.

### reader only

The restored data renders; a test write has not been verified. **Reference decision:** `hold`. **Next check:** Run a scoped test write and safely reverse the test record.

- **Owner:** Hold the reader only claim for review. Run a scoped test write and safely reverse the test record.
- **Client:** We’re not ready to confirm this part of the update. The restored data renders; a test write has not been verified.
- **Developer:** Keep `reader-only` out of eligible release claims until new evidence passes. Run a scoped test write and safely reverse the test record.
- **Executive:** No readiness claim for this item: The restored data renders; a test write has not been verified. Review the gap before distribution.
- **Changelog:** Pending verification: reader only. Run a scoped test write and safely reverse the test record.

### tenant boundary

A test account saw rows outside the approved test workspace. **Reference decision:** `hold`. **Next check:** Keep access closed while a second-account check investigates the boundary.

- **Owner:** Hold the tenant boundary claim for review. Keep access closed while a second-account check investigates the boundary.
- **Client:** We’re not ready to confirm this part of the update. A test account saw rows outside the approved test workspace.
- **Developer:** Keep `tenant-boundary` out of eligible release claims until new evidence passes. Keep access closed while a second-account check investigates the boundary.
- **Executive:** No readiness claim for this item: A test account saw rows outside the approved test workspace. Review the gap before distribution.
- **Changelog:** Pending verification: tenant boundary. Keep access closed while a second-account check investigates the boundary.
