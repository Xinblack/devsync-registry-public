# DevBrief public workspace projection

**Offline implementation reference · fictional QA only · no provider calls or publishing**

Volume 08 defines exact-scope reconciliation; Volume 12 summarizes stages and detects conflicting receipts. The workspace proposal says recipient filtering must happen before the explanation is rendered, counted, or cached. This additive module implements that boundary for a public, preview-only projection. It does not change either volume’s inputs or sample output.

## Wire it in

1. **Outside this module**, authenticate the workspace owner/adapter and use server-side grants to decide which joins are allowed. Build the public manifest from explicit approvals using an immutable GitHub repository ID, positive PR number (or null for a direct push), full 40-character commit SHA, a separately approved public alias, and an approved surface identifier. Neither a repo name nor PR text should become the alias. In the small pilot, assign one named surface per public change key.
2. Normalize evidence into separate receipts. A verified merge is a GitHub merge receipt for that exact change; preview sync, production publish and hosted journey verification are independent. A production deployment receipt must bind to the expected target surface. Journey verification must match the environment, exact surface and intended public cohort; do not pass private evidence state through as a status-only shortcut.
3. Call `publicWorkspaceBrief` using the server's audience decision. Render the returned public slice only. Rows containing no proof stay held; even “public journey confirmed” describes that exact public check, not the full initiative, payment, or delivery. No private component counts or raw text are returned, and private conflicts can neither create nor remove a public row.
4. Store the raw private evidence in its own authorized layer, not in a public cache. If you cache this projection after authorization, use the approved audience/grant generation, public fact digest, language and format version. Do not include private evidence fingerprints; invalidate on grant reduction. The reference deliberately performs no persistence or publication.

## Evidence contract

| Receipt stage | Kind | Environment | Mode |
| --- | --- | --- | --- |
| merged | github-merge | repository | observed |
| synced | builder-sync | preview | observed |
| published | deployment | production | observed |
| hostedCheck | journey | production | hosted, public cohort |
| localCheck | journey | local | local |
| mockCheck | journey | local | mock |

Both the manifest entry and receipt need public disclosure. Duplicate deliveries are idempotent; the key is repository ID + PR (or direct push) + SHA, not delivery ID. Repeated or out-of-order input yields the same sorted projection. An alias collision fails closed. Matching, contradictory public facts hold that row. Private-only findings are not evaluated into public state; resolve internal blockers in a separate owner workflow. Do not use a public slice to approve a portfolio launch.

## Run and test

```sh
node --test tests/check-public-workspace-brief.mjs
```

The cases use synthetic inputs only. They test private-data noninterference, duplicate delivery, held outcomes, public evidence mismatch, conflicting receipts and missing grants. Before adopting this in production, test real authentication, viewer isolation, grant rotation, cache invalidation and source provenance in a private environment. A caller setting a boolean or populating a “verified” field does not establish permission or authenticity.
