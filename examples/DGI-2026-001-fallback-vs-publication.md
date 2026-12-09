# DGI-2026-001 | Published feed, unfinished Council review

**Type:** Synthetic engineering example. It describes intended behavior, not any particular account or live incident.

## Scenario

A feed update is **Published**, but its review draft is **Held as Draft — Needs Review** after **Offline Fallback**. No agent notes exist and no deployment evidence was supplied. These facts do not establish who could see the update or whether any code deployed.

## What to fix

The two labels look like they contradict each other if they share one status field. Model three independent facts: feed-publication state, Council-review state, and deployment evidence. A generation failure must not flip publication, change deployment status, or claim a request was reviewed.

| Audience | Proposed wording |
| --- | --- |
| Client | Keep the existing published update visible according to its access settings. If it references rollout, say “Deployment unverified” unless the host confirms it. Do not show internal review errors. |
| Executive | “Feed update: Published. Production rollout: Not verified.” Only show the review state if that audience is permitted to see it. |
| Developer | “Feed update: Published. Council: Draft saved · AI review paused.” Show sanitized diagnosis in developer details. No agent review is recorded. |

## Approval and test

Start with the [fixture cases](../fixtures/DGI-2026-001.json); they represent synthetic inputs for the scenario above. Wire them into the existing DevBrief test runner. Assert that the three status fields render independently, status formatting has no publish side effect, and raw fallback diagnostics do not enter the client payload. Include both a different-revision deployment case and a matching production deployment case. A prospective project rule is **“Review did not finish” never means “feed was unpublished.”** Approve that rule separately after the tests pass.
