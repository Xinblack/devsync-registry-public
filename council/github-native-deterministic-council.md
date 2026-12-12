# DevBrief Concept Paper · GitHub-Native Deterministic Council

**Status:** design proposal, not deployed. **Primary goal:** produce a useful, attributable private draft with zero model-provider calls on the default path.

## Why change it

In the synthetic example, the fallback categorized visible navigation and public SEO changes as generic sign-in housekeeping. It copied a section heading, dropped a PR reference mid-sentence, and showed “Full Council” alongside timeouts and no recorded agent notes. Repository “Shipped,” explanation “Draft,” and deployment are independent. An unexplained percentage is not an approval, evidence coverage, or a calibrated probability.

## Repository contract

| Path | Responsibility |
| --- | --- |
| `council/policies/v1.json` | Versioned rules, risk classes, required checks, maintainer/approval policy and budget. |
| `council/schemas/` | Validate fact packets, ballots, verdicts, overrides and explanation drafts. |
| `registry/` and `volumes/` | Candidate and approved patterns, evidence requirements, forbidden claims, audience templates. |
| `fixtures/` and `tests/` | Sanitized event replay, negative examples, expected states, costs and latency. |
| `scripts/council/` | Pure evaluator, deterministic renderer and test runner, no provider credentials by default. |

Allowlisted policy/registry commit SHAs come from a reviewed protected branch, **not** the PR being explained. Do not execute code or workflow instructions from external PRs. Keep raw deliveries and private evidence out of runner inputs and public copies. App retains tenant-specific explanations, votes and receipts privately; generating a draft writes nothing to GitHub.

## Deterministic path

1. Verify webhook signature against original bytes, deduplicate deliveries, reject unregistered repositories, and pin base/head revisions. Treat titles, diffs, files, and comments as data. Normalize structured claims from reviewed metadata or narrowly documented diff rules. A linked rollout receipt counts only if environment and exact revision match. [GitHub webhook validation](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries)
2. Track distinct event facts (feature push, opened PR, verified merge, default-branch push, deploy). Collapse duplicate wording, not the audit chronology. Link squashed heads using GitHub PR metadata, never title similarity. Keep public effect unverified when the source does not support it.
3. Match lifecycle and required evidence using versioned patterns. No match or conflicting equally specific patterns yields a private source-only draft with a concrete evidence request. Render owner/client/developer variants from the same facts; drop empty headings and omit whole dangling reference clauses.
4. Cache by tenant, immutable repo ID, normalized fact hash, exact revision, policy/registry/renderer versions, audience and locale. Separately dedupe deliveries by verified ID. Invalidate when corrections, policy, identity, release evidence, head or content changes. Use only a pinned last-known-good bundle offline.

## Rule votes, human votes and publishing

Four named rule evaluators: **Evidence**, **Impact**, **Release & Privacy**, and **Clarity**. Each returns `rule_id`, revision, pass/fail/abstain/not-applicable, reason code and evidence references. Only policy may make a mandatory check inapplicable. Hard privacy, identity or unsupported release claims always hold; missing required evidence holds; other failures return revise; all applicable passes yield ready for human review. Never have a majority overrule a veto.

Human reviewers may approve on a registry PR or record a change-specific signed receipt verified against repository membership and tenant permissions. Specify required reviewers and separation of duties for authentication, privacy, payments and policy changes. Pin a receipt to content hash, fact hash, revision, rule version, actor, tenant and time. Refresh invalidates stale approvals. Rule results and free-text model suggestions are not human votes. An approved explanation still requires a separate authorized action to publish; the council itself does not merge or deploy.

Show separate fields: **GitHub: merged** · **Deployment: unverified** · **Explanation: held privately** · **AI review: unavailable**. Say “3 of 4 required checks resolved,” not “75% certain.” If providers timed out with zero returned votes, say so rather than “Full Council completed.”

## Cost, fairness and rollout

- Default budget is **0 provider calls** for extraction, pattern rendering, voting and cached replay. Unknown scopes remain unknown. CI/hosting still have costs.
- Optional escalation is opt-in and redacted: one provider attempt per unique fact packet, tenant quota, 15-second timeout, no automatic provider cascade. Wording suggestions cannot alter facts, vote, approve or bypass privacy. An opt-in voice/translation workflow is a separate budget.
- Log outcomes and reasons with input digests, versions, scope and spend, not full private payloads. Refuse cross-tenant reads/writes. Preserve history by appending corrected versions; hold stale receipts. [GitHub Actions safety guidance](https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target)
- Start fixture-only, then replay approved historical events privately, then shadow-score one repo, then pilot manual review. Roll back by feature flag or pinned previous bundle. Public publishing remains manual.
- Pilot gates: same inputs yield byte-stable output; 0 default-path calls; 0 unsupported release claims or cross-tenant leaks in replay; record accepted-without-edits, correction rate, cost per accepted brief, cache hit rate and p95 runtime against a baseline. No cost or conversion improvement claim until measured.

## Adaptive learning from database feedback (Volume 11)

The rule evaluator can improve future private drafts by applying an approved new rule bundle to the same authoritative evidence. It must never treat a correction or a shadow comparison as automatic approval. The [Volume 11 design and training cases](../volumes/11-adaptive-council-learning.md) define an append-only correction log, scope-keyed candidate and shadow records, an independent approval bound to exact versions, and a rollback path that advances the cache epoch. The [pure reference](adaptive-learning.mjs) returns decisions only; authentication, evidence projection, atomic promotion and auditing belong to the host app. Default model calls remain zero; publication, permission changes and cross-tenant learning are separate and never implied.
