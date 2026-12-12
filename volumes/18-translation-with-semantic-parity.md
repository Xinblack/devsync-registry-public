# DGI Volume 18 · Translation with Semantic Parity

**Six fictional scenarios and 30 curated audience explanations.** This is an offline developer reference, not a deployed feature.

Changing language must not silently change offer terms or approval state. Pin locale and source revision; match critical structured fields; require approved human wording for restricted claims.

## What to capture

Translate from a structured terms record, not a screenshot. Compare amount in integer minor units with currency and cadence, not typographic appearance. Ask locale reviewers to check scope, guarantee/negation, and approved links. Never reuse approval for a draft authored after the approved source revision.

## How to wire it

1. Identify the exact claim, release, environment and audience. Resolve authorization and source receipts before constructing evidence for the renderer. Do not attach a nearby screenshot or a different environment's receipt.
2. Put only the verified, minimum evidence fields in the offline snapshot. An unknown state does not satisfy a check.
3. Run the scoped gate for Volume 18. Its `ready` status qualifies the exact claim only. It is not permission to send, publish, update a database or change access. A hold produces a concrete next check.
4. Select an audience style from the explanation library. Use these samples to review copy quality and boundaries, not as literal updates about real records. Keep changes pinned to the exact evidence, content version and authorized audience.
5. If evidence later contradicts an earlier brief, use Volume 13's correction process. Keep the superseding proof; don't rewrite the original receipt.

**Pilot metrics.** Track critical-term mismatches, locale review completion, stale source mappings, and authorized handoff only. Show unknowns separately rather than silently excluding them.

**Reference implementation.** `council/scoped-evidence-gates.mjs` returns the readiness decision and reason codes. Authenticating senders, enforcing permissions, collecting evidence, and distributing anything are outside this implementation. Test the reference with `node --test tests/check-dgi-2026-014-018.mjs`.

## Explanation library

### matching locale

Spanish copy and source both describe a one-time 300 USD campaign with the same scope, disclaimer and inquiry destination. **Reference decision:** `ready`. **Next check:** Store the locale reviewer receipt alongside both content hashes.

- **Owner:** The scoped claim can proceed for matching locale. Store the locale reviewer receipt alongside both content hashes.
- **Client:** This part of the update was verified: Spanish copy and source both describe a one-time 300 USD campaign with the same scope, disclaimer and inquiry destination.
- **Developer:** Pin evidence for `matching-locale` to the release manifest before generating fresh copy. Store the locale reviewer receipt alongside both content hashes.
- **Executive:** A scoped verification passed: Spanish copy and source both describe a one-time 300 USD campaign with the same scope, disclaimer and inquiry destination. Do not infer broader rollout.
- **Changelog:** Verified scope: Spanish copy and source both describe a one-time 300 USD campaign with the same scope, disclaimer and inquiry destination.

### cadence drift

Translated offer says monthly instead of one-time. **Reference decision:** `hold`. **Next check:** Restore the original billing cadence before surfacing checkout copy.

- **Owner:** Hold the cadence drift claim for review. Restore the original billing cadence before surfacing checkout copy.
- **Client:** We’re not ready to confirm this part of the update. Translated offer says monthly instead of one-time.
- **Developer:** Keep `cadence-drift` out of eligible release claims until new evidence passes. Restore the original billing cadence before surfacing checkout copy.
- **Executive:** No readiness claim for this item: Translated offer says monthly instead of one-time. Review the gap before distribution.
- **Changelog:** Pending verification: cadence drift. Restore the original billing cadence before surfacing checkout copy.

### currency drift

The number stayed constant but USD changed to a different currency. **Reference decision:** `hold`. **Next check:** Match the original amount and currency together.

- **Owner:** Hold the currency drift claim for review. Match the original amount and currency together.
- **Client:** We’re not ready to confirm this part of the update. The number stayed constant but USD changed to a different currency.
- **Developer:** Keep `currency-drift` out of eligible release claims until new evidence passes. Match the original amount and currency together.
- **Executive:** No readiness claim for this item: The number stayed constant but USD changed to a different currency. Review the gap before distribution.
- **Changelog:** Pending verification: currency drift. Match the original amount and currency together.

### guarantee added

Translated marketing copy changed a non-guaranteed outcome into a promise. **Reference decision:** `hold`. **Next check:** Restore the same guarantee and opt-out meaning before approval.

- **Owner:** Hold the guarantee added claim for review. Restore the same guarantee and opt-out meaning before approval.
- **Client:** We’re not ready to confirm this part of the update. Translated marketing copy changed a non-guaranteed outcome into a promise.
- **Developer:** Keep `guarantee-added` out of eligible release claims until new evidence passes. Restore the same guarantee and opt-out meaning before approval.
- **Executive:** No readiness claim for this item: Translated marketing copy changed a non-guaranteed outcome into a promise. Review the gap before distribution.
- **Changelog:** Pending verification: guarantee added. Restore the same guarantee and opt-out meaning before approval.

### stale source

The translated version was reviewed two revisions before the current source. **Reference decision:** `hold`. **Next check:** Rebuild against the current canonical source and obtain new review.

- **Owner:** Hold the stale source claim for review. Rebuild against the current canonical source and obtain new review.
- **Client:** We’re not ready to confirm this part of the update. The translated version was reviewed two revisions before the current source.
- **Developer:** Keep `stale-source` out of eligible release claims until new evidence passes. Rebuild against the current canonical source and obtain new review.
- **Executive:** No readiness claim for this item: The translated version was reviewed two revisions before the current source. Review the gap before distribution.
- **Changelog:** Pending verification: stale source. Rebuild against the current canonical source and obtain new review.

### wrong cta

Locale variant points inquiry traffic to an unrelated payment link. **Reference decision:** `hold`. **Next check:** Replace the CTA with the authorized destination for this scope.

- **Owner:** Hold the wrong cta claim for review. Replace the CTA with the authorized destination for this scope.
- **Client:** We’re not ready to confirm this part of the update. Locale variant points inquiry traffic to an unrelated payment link.
- **Developer:** Keep `wrong-cta` out of eligible release claims until new evidence passes. Replace the CTA with the authorized destination for this scope.
- **Executive:** No readiness claim for this item: Locale variant points inquiry traffic to an unrelated payment link. Review the gap before distribution.
- **Changelog:** Pending verification: wrong cta. Replace the CTA with the authorized destination for this scope.
