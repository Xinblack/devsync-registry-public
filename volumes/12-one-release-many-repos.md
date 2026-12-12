# DGI Volume 12 · One Release, Many Repos

**20 fictional releases, 100 audience-specific explanations.** Volume 08 reconciles contradictory evidence, and Volume 11 governs how the council learns. Volume 12 takes the next step: use one reviewed release ledger to produce five briefs without turning a partial rollout into an announcement that everything shipped. This is an offline reference, not a deployed feature.

## The release ledger

| Field | Contract |
| --- | --- |
| Release membership | An owner-approved manifest names included repositories and their expected revisions. Shared labels, issues and commit titles can suggest candidates, never add members. |
| Evidence scope | Match workspace, release, repository, revision, environment and stage. An upstream verifier resolves authority and supersession before the renderer runs. |
| Stages | Record **merged**, **synced**, **published**, and **verified** separately. A stage can be confirmed, failed, in conflict, or unknown. Unknown is not failure. Verification must say what was tested and for whom. |
| Dependencies | Record migration, backfill, feature flag, audience and integration receipts separately from code. A successful route load is not proof of signup, payment or delivered email. |
| Brief versions | Pin the manifest, receipt set, template version and authorized audience. A rollback or correction produces a superseding brief; it does not erase the original. |
| Review and distribution | Strip unauthorized entries before rendering, counting, or caching. Conflicts hold the brief for review. No reference output publishes, emails or changes the release. |

Example: a storefront can be verified publicly while the editor is merged and the reporting migration has not started. Describe storefront availability, editor status, and migration separately. Don't use a portfolio-wide “live” badge. Conversely, an unchanged sibling repo does not make a scoped storefront release incomplete.

## Hookup path

1. Start with two approved repos and one real release handoff. Store explicit release membership and the expected Git revision for each repo in the workspace database. Keep evidence append-only; read a projection of active receipts only.
2. Connect GitHub merge receipts, builder sync receipts and deployment receipts as independent sources. Require hosted journey proof scoped to revision, surface, cohort and test mode before using customer-ready copy. A production receipt cannot be manufactured from a mock or preview test.
3. Filter by workspace and recipient permissions before selecting a preset. Offer **Client update** (what can I use), **Owner brief** (what remains), and **Changelog** (what changed); put Developer and Executive in the expanded menu. Design and density presets may change layout, not evidence.
4. Render known cases without a model. Route only disputed evidence or corrections to review; the council can return a hold and an evidence request, never vote missing proof into existence. Keep any optional copy rewrite behind a separate budget and review, and recheck facts after it.
5. Pilot privately with 10 release reviews. Count unsupported claims, usable briefs without edits, and actual provider calls per reviewed brief. Launch only when the pilot has zero unsupported claims; show denominators even if there are no usable briefs.

The included reference demonstrates scoped stage aggregation only. It does not authenticate receipts, enforce access, store a database, or replace the additional cohort, dependency and copy-approval gates above. The candidate copy below is curated, not generated from arbitrary receipts.

## Run it offline

- `node scripts/preview-release-brief.mjs --list`
- `node scripts/preview-release-brief.mjs brief-staggered-rollout all conflict`
- `node --test tests/check-dgi-2026-012.mjs`

## Explanation library

All text below is synthetic. The next check is not a shipped claim.

### Staggered rollout

Fixture: `brief-staggered-rollout`. **Next check:** Test publishing from the hosted editor before announcing it.

- **Owner:** Storefront is live and checked; the editor change is only merged.
- **Client:** Shoppers can browse the update now; editing and publishing are not part of this release yet.
- **Developer:** Pin the public build to the storefront commit. Keep the editor on the internal release list.
- **Executive:** One customer surface is verified; the seller-side rollout remains open.
- **Changelog:** Updated storefront browsing. Editor publishing is excluded.

### Project synced, not published

Fixture: `brief-sync-is-not-release`. **Next check:** Verify the public build revision after an approved publish.

- **Owner:** The portal is synced to its builder, but the public site still serves the prior version.
- **Client:** There’s no public change to look for yet.
- **Developer:** Builder head matches the merge; public deployment still points to the previous revision.
- **Executive:** The change is prepared but not released.
- **Changelog:** Unreleased: portal update prepared.

### Desktop passed, mobile unverified

Fixture: `brief-mobile-scope`. **Next check:** Repeat the exact checkout on a physical phone.

- **Owner:** Desktop checkout passed on the new build; phone checkout is still unverified.
- **Client:** Desktop checkout was tested. Mobile checkout hasn’t been checked.
- **Developer:** Attach the desktop browser receipt only; add a separate mobile device receipt.
- **Executive:** Checkout has partial coverage and is not ready for an all-device claim.
- **Changelog:** Verified checkout on desktop only.

### Schema staged, not applied

Fixture: `brief-schema-not-applied`. **Next check:** Check the production migration receipt before enabling the form.

- **Owner:** The form update is merged, but the production database has not received its required schema change.
- **Client:** The new form isn’t ready to use yet.
- **Developer:** Keep the flag off; confirm the migration version and retry with a synthetic record.
- **Executive:** Code is prepared; the data dependency blocks launch.
- **Changelog:** Unreleased: form redesign depends on a database update.

### New records work, old data pending

Fixture: `brief-backfill-pending`. **Next check:** Reconcile the historical import against source totals.

- **Owner:** New bookings show up in reports; historical bookings have not been imported.
- **Client:** Reports include new bookings. Older bookings are not included yet.
- **Developer:** Track new-ingest verification separately from the historical backfill.
- **Executive:** Current reporting is available; historical coverage remains incomplete.
- **Changelog:** Added reporting for new bookings only.

### App rolled back, data unchanged

Fixture: `brief-rollback-app-only`. **Next check:** Verify the old editor against the retained schema.

- **Owner:** The editor was rolled back; its database migration remains in place.
- **Client:** The editor is back on the previous version. This didn’t undo the data change.
- **Developer:** Record the prior revision as active and keep the applied schema receipt.
- **Executive:** The software rollback is complete; the remaining data compatibility check is open.
- **Changelog:** Restored the previous editor version. Database change retained.

### Public site and private console

Fixture: `brief-public-receipt-private`. **Next check:** Smoke-test the internal console separately before briefing staff.

- **Owner:** The public status page changed; the internal operations console was not part of the release.
- **Client:** The public status page is updated. No change to your account is required.
- **Developer:** Link the page’s deployment receipt. Keep the internal console outside this release manifest.
- **Executive:** Public information improved without changing internal tooling.
- **Changelog:** Updated the public status page.

### Preview passes with mock data

Fixture: `brief-search-preview-only`. **Next check:** Run a hosted search against a purpose-built test record.

- **Owner:** The new search layout works in preview with sample records; real indexing is unverified.
- **Client:** Search has a new preview, but it’s not ready for customer use.
- **Developer:** Do not promote fixture search results to a production index receipt.
- **Executive:** The interface is ready for review; search quality is still unmeasured.
- **Changelog:** Unreleased: search layout preview.

### Shared ticket, split releases

Fixture: `brief-same-ticket-not-same-release`. **Next check:** Attach a separate release ID to the admin fix.

- **Owner:** Two fixes share a ticket, but only the help center update is in this release.
- **Client:** The help center now has clearer steps. The admin change is separate.
- **Developer:** Use the release manifest rather than the ticket link as membership evidence.
- **Executive:** One of the two requested fixes shipped in this release.
- **Changelog:** Clarified help-center steps.

### Pilot cohort only

Fixture: `brief-cohort-local`. **Next check:** Confirm the next cohort has access before widening the announcement.

- **Owner:** The new calendar is verified for the pilot cohort, not for everyone.
- **Client:** Pilot members can use the new calendar. Other accounts keep the existing view.
- **Developer:** Bind the access receipt to the pilot flag and avoid default-enabled wording.
- **Executive:** Pilot verified; broader availability has not been established.
- **Changelog:** Pilot only: updated calendar view.

### Guide ahead of product

Fixture: `brief-docs-ahead`. **Next check:** Mark the guide as a preview until the feature is enabled and tested.

- **Owner:** The help guide is public, but its feature is not enabled.
- **Client:** The guide shows what’s coming; you won’t see the new control yet.
- **Developer:** Keep the docs deployment and flag evidence separate in the release brief.
- **Executive:** Documentation is available; customer access is not.
- **Changelog:** Published preview documentation. Feature not enabled.

### Page live, media still old

Fixture: `brief-asset-cdn-skew`. **Next check:** Verify the expected media asset on the public page.

- **Owner:** The landing page is live, but its media still shows the previous version.
- **Client:** The page layout changed; updated media is not showing yet.
- **Developer:** Compare the served asset digest rather than relying on the HTML release alone.
- **Executive:** The landing page shipped with a visible follow-up outstanding.
- **Changelog:** Updated landing-page layout. Media refresh pending.

### A later correction narrows a claim

Fixture: `brief-correction-supersedes`. **Next check:** Publish a correction to the audience that saw the original wording.

- **Owner:** The earlier brief overstated availability: only the read-only view was verified.
- **Client:** Correction: you can view records; editing wasn’t part of the verified change.
- **Developer:** Supersede the earlier brief; preserve its evidence and pin the corrected scope.
- **Executive:** The status was corrected; write access was never confirmed.
- **Changelog:** Corrected release note: read-only access verified.

### Website live, integration failing

Fixture: `brief-integration-expected-failure`. **Next check:** Restore a verified inquiry receipt before promoting the page.

- **Owner:** The inquiry page is public, but sending inquiries failed in the hosted check.
- **Client:** You can view the page. The online inquiry form isn’t working reliably yet.
- **Developer:** Hold the form claim; record the hosted failure against the exact site revision.
- **Executive:** The page is available, but the conversion path is blocked.
- **Changelog:** Inquiry page published; form submission remains unverified after a failed check.

### Sandbox payment only

Fixture: `brief-provider-test-is-not-paid`. **Next check:** Verify production setup separately before announcing payments.

- **Owner:** Sandbox checkout succeeded; no live payment was tested.
- **Client:** Live payments are not available as part of this update.
- **Developer:** Keep sandbox checkout and production payment evidence separate.
- **Executive:** Billing passed a test-mode check. Revenue and conversion remain unmeasured.
- **Changelog:** Unreleased: sandbox checkout verified.

### Regional availability

Fixture: `brief-timezone-boundary`. **Next check:** Check each additional region separately before expanding the claim.

- **Owner:** The new delivery estimate appears in one market; other markets were not tested.
- **Client:** The updated estimate is available in the tested region only.
- **Developer:** Store region on the receipt and keep an unsupported market out of the output.
- **Executive:** One regional launch is verified; broader coverage is open.
- **Changelog:** Updated delivery estimates for the tested region.

### Availability versus adoption

Fixture: `brief-issue-response-not-usage`. **Next check:** Compare completion rates for eligible sessions after release.

- **Owner:** The onboarding update is live, but there is no evidence yet that more people finish signup.
- **Client:** The updated signup screens are available now.
- **Developer:** Add eligible signup counts and completions before reporting any lift.
- **Executive:** Shipped the update. Its effect on signup completion is not yet known.
- **Changelog:** Updated onboarding screens; no adoption claim.

### Dashboard connected to one source

Fixture: `brief-partial-connection`. **Next check:** Verify the lead-time feed separately before adding it to the brief.

- **Owner:** The dashboard shows the verified inventory feed; supplier lead times are disconnected.
- **Client:** You can see inventory. Supplier lead times aren’t shown yet.
- **Developer:** Bind the inventory receipt to its connector and leave the other feed out.
- **Executive:** Inventory coverage is verified; the second source is outstanding.
- **Changelog:** Added inventory feed. Supplier lead times are not included.

### Retry verified; do not count two outcomes

Fixture: `brief-worker-retry-not-dupe`. **Next check:** Check a longer interrupted run before claiming broad recovery.

- **Owner:** The worker retried a stalled task, and one final output was recorded.
- **Client:** The tested interruption recovered and produced one result.
- **Developer:** Use the completion ID to deduplicate attempts and separate attempts from outputs.
- **Executive:** One recovery passed; resilience at scale has not been demonstrated.
- **Changelog:** Verified one retry with one completed output.

### Cross-team handoff pending

Fixture: `brief-handoff-blocked`. **Next check:** Complete an import and open the exported item in the hosted reader.

- **Owner:** The publishing service is live, but the downstream reader has not confirmed it can open the new export.
- **Client:** Exports are available; opening them in the reader is not verified yet.
- **Developer:** Attach the publishing receipt separately from reader import and open receipts.
- **Executive:** The producer shipped; the end-to-end handoff is still open.
- **Changelog:** Added export support; reader compatibility pending.
