# DGI Volume 02 · Explaining Mixed Changes Without Model Credits

**Status:** candidate research set, not promoted app policy. **Input:** four synthetic examples for developers. No original images or delivery IDs are included.

## Four cases, twelve reusable explanations

### branch-push-mixed-navigation-seo
- **Observed issue:** A raw commit title and auth-path hit were rewritten as invisible sign-in housekeeping.
- **Apply to:** `feature_branch_push` with linked evidence. Signals: commit-header, moderator-home-link, public-rendering.
- **Owner:** The branch adds a Home link for moderators and makes public page content readable without JavaScript. The change is not verified live.
- **Client:** A preview update makes it easier for moderators to return Home. Public page content is prepared for search crawlers; it is not confirmed live.
- **Developer:** The diff adds a moderator Home route link and renders public content in server HTML. Do not attribute this commit to a password or permission change.
- **Next check:** Review navigation and inspect server HTML; verify the published revision separately.

### pr-opened-multi-surface-onboarding
- **Observed issue:** An isolated section heading became a checkmarked bullet and a removed PR number left a dangling clause.
- **Apply to:** `pr_opened` with linked evidence. Signals: pr-opened, artist-two-field-setup, staff-handoff, public-preview.
- **Owner:** The pull request makes new-artist signup shorter, adds self-serve or staff-assisted storefront setup, and clarifies the dashboards. It is a proposal, not an announcement.
- **Client:** The preview gives artists a shorter start and a choice: build a storefront or ask staff. The artist still decides when to publish.
- **Developer:** The PR covers a role-aware callback, onboarding, dashboard priority, and staff setup UI. Preserve a linked dependency only if its PR reference is known.
- **Next check:** Verify an email-confirmed artist can reach setup and a request appears in the staff queue.

### main-push-not-deploy
- **Observed issue:** The feed displayed both Draft and Shipped; a main push was treated like a release even though no deployment evidence was shown.
- **Apply to:** `default_branch_push` with linked evidence. Signals: main-push, verified-pr-link, local-fixtures.
- **Owner:** The the example storefront app update is on GitHub main. Live publication, real sign-in and staff request delivery still need verification.
- **Client:** The update has been merged. We haven’t verified that it is live, so wait for the release announcement.
- **Developer:** The squash-merge receipt links the PR to main. Local checks passed; no matching production deployment receipt, and hosted verification is still pending.
- **Next check:** Verify the exact deployed SHA and repeat sign-in and staff delivery before announcing.

### offline-no-completed-agent-votes
- **Observed issue:** The full council label and 35% badge do not establish a completed quorum, meaning of the percentage, or approval.
- **Apply to:** `provider_timeout` with linked evidence. Signals: provider-timeouts, no-agent-notes, held-private.
- **Owner:** A draft was saved, but AI review timed out. No individual agent votes are shown. Review missing facts before publishing.
- **Client:** This update is still a private draft awaiting review.
- **Developer:** Provider calls timed out in the drafting phase. Keep model availability separate from deterministic rule ballots, confidence, and publication permission.
- **Next check:** Use the registry fallback and show which required checks are unresolved; do not automatically retry multiple providers.

## Import contract

1. Store confirmed facts once. Attach exact evidence scope (proposed diff, isolated fixture, verified repository merge, or verified deployment), repository identifier, revision, environment if applicable, and review status. Capture-only evidence describes the screen, not whether code ran or customers saw it.
2. Reuse presentation patterns, not facts. Match the lifecycle event and at least the required signals below; evaluate more than one intent for mixed changes. The presence of an auth file does not prove a customer login changed.
3. Convert headings into structure, not checkmarked claims. Render PR links only from verified typed references; if missing, drop the entire dangling clause. Never manufacture confidence or imply model quorum.
4. Preserve three axes: **GitHub state**, **deployment state**, **explanation visibility/review state**. Merged does not mean deployed. “No visible change” is a positive claim and needs proof. Passing isolated tests aren't production verification.
5. Keep approvals and corrections versioned. Freeze evidence and editor decision independently; corrections change future renders, not historical receipts. Redact case exports and keep original source material outside all importer globs.
6. No automatic presentation to customers. If evidence is missing or contradictory, retain a private facts-only draft and show the next check before any optional paid escalation.

**Verification boundary:** a GitHub merge receipt does not establish production deployment or successful real-account handoff. Cite authorized, revision-matched proof before claiming either.
