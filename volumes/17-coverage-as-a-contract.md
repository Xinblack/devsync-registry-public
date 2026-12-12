# DGI Volume 17 · Coverage as a Contract

**Six fictional scenarios and 30 curated audience explanations.** This is an offline developer reference, not a deployed feature.

A pass only covers the journey, device, input and environment actually checked. Require all named evidence modes and exact revision, population, and environment.

## What to capture

A fixture, emulation, physical-device run, accessibility review and production readback answer different questions. Pin coverage to a journey assertion, not merely an open route. Distinguish contrast and keyboard checks from real assistive-technology testing.

## How to wire it

1. Identify the exact claim, release, environment and audience. Resolve authorization and source receipts before constructing evidence for the renderer. Do not attach a nearby screenshot or a different environment's receipt.
2. Put only the verified, minimum evidence fields in the offline snapshot. An unknown state does not satisfy a check.
3. Run the scoped gate for Volume 17. Its `ready` status qualifies the exact claim only. It is not permission to send, publish, update a database or change access. A hold produces a concrete next check.
4. Select an audience style from the explanation library. Use these samples to review copy quality and boundaries, not as literal updates about real records. Keep changes pinned to the exact evidence, content version and authorized audience.
5. If evidence later contradicts an earlier brief, use Volume 13's correction process. Keep the superseding proof; don't rewrite the original receipt.

**Pilot metrics.** Count required modes passed per target journey, missing versus failed runs, and permitted publication wording. Show unknowns separately rather than silently excluding them.

**Reference implementation.** `council/scoped-evidence-gates.mjs` returns the readiness decision and reason codes. Authenticating senders, enforcing permissions, collecting evidence, and distributing anything are outside this implementation. Test the reference with `node --test tests/check-dgi-2026-014-018.mjs`.

## Explanation library

### covered

The desktop keyboard, mobile screen reader and physical Safari journeys completed on the exact hosted build. **Reference decision:** `ready`. **Next check:** Keep the three individual receipts rather than generalizing coverage to all devices.

- **Owner:** The scoped claim can proceed for covered. Keep the three individual receipts rather than generalizing coverage to all devices.
- **Client:** This part of the update was verified: The desktop keyboard, mobile screen reader and physical Safari journeys completed on the exact hosted build.
- **Developer:** Pin evidence for `covered` to the release manifest before generating fresh copy. Keep the three individual receipts rather than generalizing coverage to all devices.
- **Executive:** A scoped verification passed: The desktop keyboard, mobile screen reader and physical Safari journeys completed on the exact hosted build. Do not infer broader rollout.
- **Changelog:** Verified scope: The desktop keyboard, mobile screen reader and physical Safari journeys completed on the exact hosted build.

### emulator only

A mobile emulator passed; there is no physical Safari receipt. **Reference decision:** `hold`. **Next check:** Repeat the journey on a physical Safari device.

- **Owner:** Hold the emulator only claim for review. Repeat the journey on a physical Safari device.
- **Client:** We’re not ready to confirm this part of the update. A mobile emulator passed; there is no physical Safari receipt.
- **Developer:** Keep `emulator-only` out of eligible release claims until new evidence passes. Repeat the journey on a physical Safari device.
- **Executive:** No readiness claim for this item: A mobile emulator passed; there is no physical Safari receipt. Review the gap before distribution.
- **Changelog:** Pending verification: emulator only. Repeat the journey on a physical Safari device.

### focus failure

The appointment dialog lost focus after dismissal. **Reference decision:** `hold`. **Next check:** Restore focus to the initiating element and rerun the journey.

- **Owner:** Hold the focus failure claim for review. Restore focus to the initiating element and rerun the journey.
- **Client:** We’re not ready to confirm this part of the update. The appointment dialog lost focus after dismissal.
- **Developer:** Keep `focus-failure` out of eligible release claims until new evidence passes. Restore focus to the initiating element and rerun the journey.
- **Executive:** No readiness claim for this item: The appointment dialog lost focus after dismissal. Review the gap before distribution.
- **Changelog:** Pending verification: focus failure. Restore focus to the initiating element and rerun the journey.

### old build

Every requested mode passed on the previous revision. **Reference decision:** `hold`. **Next check:** Rerun checks against the exact release candidate.

- **Owner:** Hold the old build claim for review. Rerun checks against the exact release candidate.
- **Client:** We’re not ready to confirm this part of the update. Every requested mode passed on the previous revision.
- **Developer:** Keep `old-build` out of eligible release claims until new evidence passes. Rerun checks against the exact release candidate.
- **Executive:** No readiness claim for this item: Every requested mode passed on the previous revision. Review the gap before distribution.
- **Changelog:** Pending verification: old build. Rerun checks against the exact release candidate.

### admin not client

The reviewed flow used an administrator, not the intended customer role. **Reference decision:** `hold`. **Next check:** Use an approved test account with the intended client role.

- **Owner:** Hold the admin not client claim for review. Use an approved test account with the intended client role.
- **Client:** We’re not ready to confirm this part of the update. The reviewed flow used an administrator, not the intended customer role.
- **Developer:** Keep `admin-not-client` out of eligible release claims until new evidence passes. Use an approved test account with the intended client role.
- **Executive:** No readiness claim for this item: The reviewed flow used an administrator, not the intended customer role. Review the gap before distribution.
- **Changelog:** Pending verification: admin not client. Use an approved test account with the intended client role.

### preview not live

The app preview passed, but the live environment was not tested. **Reference decision:** `hold`. **Next check:** Check the published destination without reusing preview receipts.

- **Owner:** Hold the preview not live claim for review. Check the published destination without reusing preview receipts.
- **Client:** We’re not ready to confirm this part of the update. The app preview passed, but the live environment was not tested.
- **Developer:** Keep `preview-not-live` out of eligible release claims until new evidence passes. Check the published destination without reusing preview receipts.
- **Executive:** No readiness claim for this item: The app preview passed, but the live environment was not tested. Review the gap before distribution.
- **Changelog:** Pending verification: preview not live. Check the published destination without reusing preview receipts.
