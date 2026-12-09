# Volume 01 | Adaptive Response Library

Status: proposed. DV Tech maintains the registry; the DevBrief team validates app integration.

## Data model
- Evidence: project, source, observed result, revision/environment, time, access.
- Claims: stable ID, version, linked evidence and verification state.
- Responses: audience, exact claim versions, published version, model or deterministic template version.
- Corrections: exact line, reason, proposed fix, supporting evidence, reviewer, disposition.
- Rules: scope, version, start date, exceptions, and passing regression examples.

## Correction workflow
An editor flags a line, previews the affected audience views, and proposes a versioned correction. A factual correction updates the claim and stages only dependent responses. A wording change affects one view. A repeated issue can become a scoped rule after review and tests. Keep historical responses auditable.

## Starting case: merged does not mean live
Example claim: PR merged; no matching production deployment evidence. Client: deployment not verified. Executive: awaiting release verification. Developer: include the source revision and missing deployment event. A SQL migration file also is not evidence of execution. Validate environment and revision for every status.

## Credit-aware depth
Serve saved, audience-authorized versions by default; render a deterministic base from approved facts. Use optional generation only for a novel explanation or deeper request, then cache by audience, evidence/rule versions, and access scope. Keep live and review states separate. If generation is unavailable, preserve the draft and show AI review paused. No silent publishing or automatic rule promotion.

## First staging check
Use a synthetic project update with a known evidence state. Prove one factual fix reaches its dependent views, a wording fix stays local, a duplicate event is harmless, an outdated approval cannot overwrite a newer correction, and a client cannot get developer-only content. Prove a provider outage does not erase or publish anything.

## Reference example
See [DGI-2026-001: Published feed, unfinished Council review](../examples/DGI-2026-001-fallback-vs-publication.md). The executable reference contract is `node tests/check-dgi-2026-001.mjs`. It does not verify that the live DevBrief implementation follows the contract.
