# DGI Volume 16 · Integration Handoff Without False Success

**Six fictional scenarios and 30 curated audience explanations.** This is an offline developer reference, not a deployed feature.

Provider acceptance is not the same as a usable downstream result. Require the expected event identity, authorized environment, a final success state, one side effect, and downstream readback.

## What to capture

Record accepted, attempted, completed and verified independently. Use an idempotency key for each intended effect, not each retry. A test callback proves only its exact environment. If a sending receipt is uncertain, verify provider results before retrying; do not double send.

## How to wire it

1. Identify the exact claim, release, environment and audience. Resolve authorization and source receipts before constructing evidence for the renderer. Do not attach a nearby screenshot or a different environment's receipt.
2. Put only the verified, minimum evidence fields in the offline snapshot. An unknown state does not satisfy a check.
3. Run the scoped gate for Volume 16. Its `ready` status qualifies the exact claim only. It is not permission to send, publish, update a database or change access. A hold produces a concrete next check.
4. Select an audience style from the explanation library. Use these samples to review copy quality and boundaries, not as literal updates about real records. Keep changes pinned to the exact evidence, content version and authorized audience.
5. If evidence later contradicts an earlier brief, use Volume 13's correction process. Keep the superseding proof; don't rewrite the original receipt.

**Pilot metrics.** Capture receipts missing readback, duplicates per unique event, and time to resolve unknown states. Show unknowns separately rather than silently excluding them.

**Reference implementation.** `council/scoped-evidence-gates.mjs` returns the readiness decision and reason codes. Authenticating senders, enforcing permissions, collecting evidence, and distributing anything are outside this implementation. Test the reference with `node --test tests/check-dgi-2026-014-018.mjs`.

## Explanation library

### verified job

One sandbox event reached the expected terminal state and the downstream fixture reads back. **Reference decision:** `ready`. **Next check:** Keep the exact event and readback pair.

- **Owner:** The scoped claim can proceed for verified job. Keep the exact event and readback pair.
- **Client:** This part of the update was verified: One sandbox event reached the expected terminal state and the downstream fixture reads back.
- **Developer:** Pin evidence for `verified-job` to the release manifest before generating fresh copy. Keep the exact event and readback pair.
- **Executive:** A scoped verification passed: One sandbox event reached the expected terminal state and the downstream fixture reads back. Do not infer broader rollout.
- **Changelog:** Verified scope: One sandbox event reached the expected terminal state and the downstream fixture reads back.

### accepted no final

A queue accepted the event; processing remains pending. **Reference decision:** `hold`. **Next check:** Wait for a terminal receipt rather than re-enqueueing the event.

- **Owner:** Hold the accepted no final claim for review. Wait for a terminal receipt rather than re-enqueueing the event.
- **Client:** We’re not ready to confirm this part of the update. A queue accepted the event; processing remains pending.
- **Developer:** Keep `accepted-no-final` out of eligible release claims until new evidence passes. Wait for a terminal receipt rather than re-enqueueing the event.
- **Executive:** No readiness claim for this item: A queue accepted the event; processing remains pending. Review the gap before distribution.
- **Changelog:** Pending verification: accepted no final. Wait for a terminal receipt rather than re-enqueueing the event.

### replay doubled

A retry created two side effects for one intended operation. **Reference decision:** `hold`. **Next check:** Reconcile duplicates without rerunning the operation.

- **Owner:** Hold the replay doubled claim for review. Reconcile duplicates without rerunning the operation.
- **Client:** We’re not ready to confirm this part of the update. A retry created two side effects for one intended operation.
- **Developer:** Keep `replay-doubled` out of eligible release claims until new evidence passes. Reconcile duplicates without rerunning the operation.
- **Executive:** No readiness claim for this item: A retry created two side effects for one intended operation. Review the gap before distribution.
- **Changelog:** Pending verification: replay doubled. Reconcile duplicates without rerunning the operation.

### staging for production

The callback is genuine but belongs to staging, not the target. **Reference decision:** `hold`. **Next check:** Find a receipt tied to the intended environment.

- **Owner:** Hold the staging for production claim for review. Find a receipt tied to the intended environment.
- **Client:** We’re not ready to confirm this part of the update. The callback is genuine but belongs to staging, not the target.
- **Developer:** Keep `staging-for-production` out of eligible release claims until new evidence passes. Find a receipt tied to the intended environment.
- **Executive:** No readiness claim for this item: The callback is genuine but belongs to staging, not the target. Review the gap before distribution.
- **Changelog:** Pending verification: staging for production. Find a receipt tied to the intended environment.

### missing readback

Provider reported success but a verified downstream receipt is absent. **Reference decision:** `hold`. **Next check:** Read the downstream object in the authorized scope.

- **Owner:** Hold the missing readback claim for review. Read the downstream object in the authorized scope.
- **Client:** We’re not ready to confirm this part of the update. Provider reported success but a verified downstream receipt is absent.
- **Developer:** Keep `missing-readback` out of eligible release claims until new evidence passes. Read the downstream object in the authorized scope.
- **Executive:** No readiness claim for this item: Provider reported success but a verified downstream receipt is absent. Review the gap before distribution.
- **Changelog:** Pending verification: missing readback. Read the downstream object in the authorized scope.

### manual unverified

A manually supplied screenshot is not an authenticated result for this integration event. **Reference decision:** `hold`. **Next check:** Request a provider or verified operator receipt bound to the event.

- **Owner:** Hold the manual unverified claim for review. Request a provider or verified operator receipt bound to the event.
- **Client:** We’re not ready to confirm this part of the update. A manually supplied screenshot is not an authenticated result for this integration event.
- **Developer:** Keep `manual-unverified` out of eligible release claims until new evidence passes. Request a provider or verified operator receipt bound to the event.
- **Executive:** No readiness claim for this item: A manually supplied screenshot is not an authenticated result for this integration event. Review the gap before distribution.
- **Changelog:** Pending verification: manual unverified. Request a provider or verified operator receipt bound to the event.
