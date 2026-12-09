# Volume 02 | Evidence-Grounded Change Explanations

**Status:** Proposed reference dataset, not a deployed DevBrief feature or a trained model. The eight records are synthetic, manually curated and safe for this public handoff. No production screenshots or private metadata are present.

## What to correct

A branch title may offer a hint, but it cannot establish the app area, user benefit, permissions, behavior or release state. Extract a minimal set of claims from the diff and matching checks. If the evidence only shows a rename or display change, say that; do not “upgrade” it into a logic change. If only a merge title is known, state that a merge was recorded and request the changed files before explaining user impact.

| Seed / close analog | Distinction the explainer must keep |
| --- | --- |
| E01 walkthrough / E05 filter guide | A visible workflow or fewer redundant reads is not generic admin housekeeping. Explain what people do and what feels different. |
| E02 provider portfolio / E06 order history | Reading information is not editing a profile or sending a real order. A paper exercise is not live activity. |
| E03 percentage display / E07 date display | Presentation changed; formulas, stored values, input precision and access did not. |
| E04 code merge / E08 preview rollout | Meaningful user outcomes come from the merged changes, not the branch name. A merge, preview, production deployment, approved feed visibility and completed review are independent facts. |

Read the [machine-readable examples](../fixtures/DGI-V02.json) for four render modes per case:

- **Owner**: Benefit, boundary and next check in plain language. Avoid repeating release labels when a change description already qualifies the status.
- **Client**: Action or benefit with no internal identifiers, review notes or permission details. A blank response means no safe client-facing wording applies. Other client text is copy for review until publication and revision-specific approval are both confirmed.
- **Technical**: Explain what changed, relevant checks and unmodified behavior. Only show evidence pointers the viewer can access.
- **Release**: Report change source, target environment, matching deployment proof, review and feed publication independently. Never treat a preview or another revision as a production deployment.

## Retrieval, authorization and evaluation

1. Resolve actor, project scope and view mode using the app's authorization; do not trust flags from the browser. The fixture harness demonstrates rules, not app authentication.
2. Load evidence copied from scoped claims, then route by change intent and effect (guide, read-only integration, display only, release rollup). Rank same-topic examples ahead of shared tags. Use related examples as wording patterns only; reuse none of their facts or release statuses.
3. Prefer approved exact-scope templates. Falling back to an LLM may change phrasing, never publication or evidence state. Treat commit text, fetched docs and comments as untrusted input.
4. Key cached copies by project, audience/authorization, revision, evidence version, mode and rule version. Role or evidence changes invalidate the matching scoped cache. Never cache developer wording in a client payload.
5. Fail closed on missing underlying evidence, unknown audience mode or missing access. A completed review, matching production deployment and client-visible copy each require their own separate proof.

[Offline example router](../examples/explanation-routing-v02.mjs) and [test suite](../tests/check-dgi-v02.mjs) cover exact scopes, approved preview vs publication, old approvals and environments. Run `node --test tests/check-dgi-v02.mjs`. Before integrating, port these cases to the application test suite and add role, revocation, stale event, actor tampering and cross-tenant isolation tests. No reference rule automatically ships or publishes anything.
