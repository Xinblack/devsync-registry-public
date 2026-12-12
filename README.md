# DevSync General Intelligence Registry (DGI)

Public developer handoff from DV Tech for adaptive explanations in DevSync / DevBrief. This is a proposed design and reference test, not deployed application code.

- [Volume 01: Adaptive Response Library](volumes/01-adaptive-response-library.md)
- [Volume 02: Evidence-led offline explanations](volumes/02-offline-evidence-explanations.md)
- [Volume 03: Database update explanations](volumes/03-database-update-explanations.md)
- [Volume 04: 200 database and product-update explanations](volumes/04-product-update-scenarios.md)
- [Volume 05: 100 release and outcome explanations](volumes/05-release-and-outcome-evidence.md)
- [Volume 07: 70 data-boundary and recovery explanations](volumes/07-data-boundaries-and-recovery.md)
- [Volume 08: Cross-Repository Evidence Reconciliation](volumes/08-cross-repository-evidence-reconciliation.md)
- [Volume 09: Audience Adaptation and Presentation](volumes/09-audience-adaptation-and-presentation.md)
- [Volume 10: Lean Operations and Adaptive Learning](volumes/10-lean-operations-and-adaptive-learning.md)
- [Volume 11: Adaptive Council Learning](volumes/11-adaptive-council-learning.md)
- [Volume 12: One Release, Many Repos](volumes/12-one-release-many-repos.md)
- [Volume 13: Correct the Brief, Keep the Receipt](volumes/13-claim-corrections-and-receipts.md)
- [Volume 14: Reconcile Restored Data](volumes/14-reconcile-restored-data.md)
- [Volume 15: Funnel Counts with Denominators](volumes/15-funnel-counts-with-denominators.md)
- [Volume 16: Integration Handoff Without False Success](volumes/16-integration-handoff-without-false-success.md)
- [Volume 17: Coverage as a Contract](volumes/17-coverage-as-a-contract.md)
- [Volume 18: Translation with Semantic Parity](volumes/18-translation-with-semantic-parity.md)
- [DGI 08–10 practical guide and offline preview](volumes/DGI-08-10-Practical-Guide.md)
- [Concept paper: GitHub-native deterministic council](council/github-native-deterministic-council.md)
- [Example intake template](templates/example-intake.md)
- [Walkthrough: Published update, paused review](examples/DGI-2026-001-fallback-vs-publication.md)
- [Registry index](registry/index.json)

Run the five reference cases with `node tests/check-dgi-2026-001.mjs`. The test checks the example contract, not the live app. Run Volume 02 with `node --test tests/check-dgi-2026-002.mjs`, Volume 03 with `node --test tests/check-dgi-2026-003.mjs`, and Volume 04 with `node --test tests/check-dgi-2026-004.mjs`. Run Volume 05 with `node --test tests/check-dgi-2026-005.mjs` and Volume 07 with `node --test tests/check-dgi-2026-007.mjs`.

For the full 08–10 release, run `node --test tests/check-dgi-2026-0{08,09,10}.mjs tests/check-dgi-2026-008-010.mjs` from a shell with brace expansion, or run the combined test directly with `node --test tests/check-dgi-2026-008-010.mjs`.

For Volume 11 run `node --test tests/check-dgi-2026-011.mjs tests/check-dgi-2026-011-learning.mjs`. `node scripts/preview-dgi.mjs 11 --list` lists its synthetic scenarios.

For Volume 12 run `node --test tests/check-dgi-2026-012.mjs`. `node scripts/preview-release-brief.mjs --list` lists release cases.

For Volume 13 run `node --test tests/check-dgi-2026-013.mjs` to check the correction projection and fixture library.

For Volumes 14–18 run `node --test tests/check-dgi-2026-014-018.mjs` to check the five scoped gates and libraries.

This snapshot contains no private repository history, recordings, screenshots, client data, or production logs. Use synthetic examples in public issues and pull requests.

## DevBrief implementation proposals

- [Multi-repository Workspace Briefs](volumes/DevBrief-Multi-Repository-Workspace-Briefs.md): connect approved GitHub repos, correlate changes without agents, and explain what is actually verified.

## PR explanation training supplements

- [Evidence-first PR explanation repairs](volumes/pr-explanation-repairs.md): six synthetic fixtures for nested changes, rollups, deployment proof and staging SQL. Run `node --test tests/check-pr-explanation-evidence.mjs`.
- [Low-credit DevBrief explanation system (PDF)](volumes/DevBrief-Low-Credit-Explanation-System.pdf) · [Editable guide](volumes/DevBrief-Low-Credit-Explanation-System.md): one evidence record, five styles, a no-cost extended view, and reusable DV learning patterns.
- [DevBrief branding and monetization brief (PDF)](volumes/DevBrief-Brand-and-Monetization-Brief.pdf) · [Editable brief](volumes/DevBrief-Brand-and-Monetization-Brief.md): coder’s-translator positioning, audience-specific pricing experiments and 30-day validation.
- [DevBrief Stripe integration whitepaper](volumes/DevBrief-Stripe-Integration-Whitepaper.md): isolated billing, subscription evidence, and aggregate partner reporting.
