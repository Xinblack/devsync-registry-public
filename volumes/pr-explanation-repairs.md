# Evidence-first PR explanations | Repair set 01

**Status:** Proposed, public synthetic training material. Six curated repairs, each with owner, technical and changelog wording. Nothing here identifies a live repository event or changes an application, migration, deployment or client feed.

| Repair | What the explainer should learn | What the explainer must not infer |
| --- | --- | --- |
| R01: duplicate navigation | Describe the one observable auth-handoff change, attached to the exact child revision. | Customer-account preferences, admin housekeeping or a live release. |
| R02: selected destination | Say returning password sign-ins go back to the design the person selected. | Profile edits, password policy, password reset, or behavior for other paths. |
| R03: aggregate PR | Summarize included verified effects once, then state that the PR was merged. | A production deployment inferred from merge, an older revision’s receipt or the copy’s draft feed. |
| R04: staging guard | Explain the pre-release guard and evaluate its file path and purpose. | A SQL file or staging execution means a live database migrated. |
| R05: preview verification | Name the incomplete-data label, the verified preview and the unresolved production state. | A preview proves a client-visible release, or the display change repaired missing input. |

| R06: booking and staging surfaces | Distinguish the booking inbox, limited-release controls and staged waitlist; select language for each supported brief style. | Generic analytics housekeeping, a live waitlist, or offline fallback being a verified review. |

**Style calibration:** R06 includes Detailed Brief, Executive Brief, Client Friendly, Launch / Milestone, Technical Stakeholder and Extended breakdown. Each is a wording variant, not a permission level. Even Client Friendly is only an internal preview while held as draft. Offline Fallback is a generation state; Held as Draft is a review state.

## Evidence ladder

1. Capture the PR ID and exact head, merge or child revision with scoped references to authenticated changed files and relevant tests. A commit headline is a retrieval hint, never a sufficient feature receipt.
2. **Child commit view:** use only the requested child revision's documented effect. **PR view:** limit to the requested PR's exact diff and the authenticated list of included commits; deduplicate effect IDs. Exclude siblings of a child, other PRs and unrelated branches. State what changed for people first.
3. **PR status:** require a matching merge receipt. **Deployment:** require a matching revision and explicit target environment with a successful receipt. **Migration:** match the migration IDs, revision, success and production environment independently. A staging guard under documentation is training or staging evidence only. **Feed:** independently verify its authorized visibility outside this fixture; even a merged and deployed feature can have a draft post.
4. Generate owner, technical and changelog previews using the same evidence. If a required source or status changes, withhold the existing copy for review. A record marked “merged” cannot alone carry a “Shipped” badge. A label saying deployment unverified must not be paired with wording that implies live availability.
5. Compare against each record's explicit anti-claims and reviewer checklist. The fixture's regex checks only cover enumerated examples; actual application integrations still need typed facts, provenance/access controls and robust QA. No training record provides authority to approve, publish or run anything.

See the [fixture set](../fixtures/DGI-PR-REPAIRS-01.json), [registry labels](../registry/pr-explanation-repairs.json) and [offline test script](../tests/check-pr-explanation-evidence.mjs). Run `node --test tests/check-pr-explanation-evidence.mjs`.
