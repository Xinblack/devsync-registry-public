# DGI operator's guide: evidence, audience, and cost

**Status: reference patterns only.** Everything in the three candidate volumes is synthetic. The fixture router does not authenticate a receipt, connect GitHub, deploy, or publish. Treat its output as a private draft pending human review.

## Pick the volume by the question, not the repo

| If you need to answer… | Start here | The first check |
| --- | --- | --- |
| “Which changes belong together, and what was actually verified?” | Volume 08 | Pin repository, exact revision, subject, and environment; distinguish explicit links from suggested ones. |
| “How should we say it to this reader?” | Volume 09 | Filter to the reader's approved scope before picking a presentation or writing impact. |
| “Can we reuse the answer, and what did that save?” | Volume 10 | Check the facts, policy and audience versions before using a cached draft; measure model usage rather than inferring it from a quick response. |

Use the [workspace setup handbook](DevBrief-Multi-Repository-Workspace-Briefs.md) for connector and authorization design. The patterns here begin *after* those inputs are normalized and authorized.

## One packet, five views, two independent statuses

1. **Build the fact packet once.** Preserve a traceable source receipt for each supported statement. Store code state and rollout or outcome as independent facts. A merge, production deploy, enabled feature, and end-to-end customer result are not synonyms. If two verified receipts disagree at the same scope, stop rather than choosing the more flattering one.
2. **Project facts to the authorized audience.** Start with Client Brief for a customer, Owner Review for someone deciding what to approve next, or Developer Trail for someone implementing the follow-up. Executive and changelog variants use the same evidence, not a second inference. A narrower audience should get the same output it would get if hidden repositories had never existed. Do not ship hidden evidence in HTML, metadata, caches, or exports.
3. **Render deterministically.** The router matches one explicit intent and requires the listed evidence. Use a specific next check rather than a generic “investigate”. If a match or tight evidence is missing, keep the draft private and ask for the smallest missing proof. More polished wording is not more certainty.
4. **Review separately from publishing.** The evaluator can say “ready for review” and provide reasons; it cannot approve itself or act on GitHub. Never let a majority override a missing evidence, identity, or privacy requirement. A corrected draft may supersede an earlier draft without changing the historical release state.

### Worked example (fictional)

An initiative includes an interface change and a server change. The interface has a merge and a staging browser receipt. The server has a merge but no verified production receipt. A later integration test applies to an older revision.

- **Owner:** “The interface is ready to review in staging. Confirm the current server revision there before calling the workflow ready.”
- **Client:** “The screen is available for a staging preview. We haven't verified the complete workflow yet.”
- **Developer:** “Pair the interface staging receipt with an exact server revision and rerun the integration test against that pair. The earlier test is evidence for the older revision only.”
- **Executive:** “Staging preview is ready. Release readiness remains unverified.”
- **Changelog:** “Prepared the interface for staging review. No production availability is claimed.”

In this example, all five variants intentionally avoid claiming the interface is live in production, that the server passed the new test, or that a customer completed the workflow.

## The cost ladder: stop at the lowest useful step

| State | Do this | Model calls |
| --- | --- | --- |
| Scoped evidence and exact draft already exist | Reuse the approved rendering within the same audience and version scope | 0 |
| Evidence exists but the view changed | Render the new audience's authorized projection from pinned patterns | 0 |
| New fact or correction arrived | Invalidate only affected drafts, recompute relevant rules and compare the result | 0 by default |
| Proof is incomplete or conflicting | Hold and surface a targeted evidence request | 0 |
| Wording needs judgment and the reviewer requests it | Optionally propose a redacted rewrite under a workspace cap; rerun checks and require separate approval | One bounded attempt if approved |

Keep two costs apart: **default-path model calls** and **total operating cost**. Storage, indexing, CI, and humans still cost time or money. For a pilot report model attempts per accepted brief, human correction rate, cache hit rate on eligible rerenders, and time from evidence arrival to approval. Include holds and rejected suggestions in the denominator where appropriate; never hide them to make efficiency look better.

## Adopt in this order

- Import candidate fixtures without promoting them into the default registry policy.
- Review a few intentionally wrong examples first; agree on which proof would change each answer.
- Test one private multi-repo initiative and one restricted audience alongside an owner's view.
- Capture human edits as specific approved corrections with expiry or review ownership. Promote only patterns that generalize to a second independent case without changing facts.
- Re-run the bundled suite before changing renderer assumptions. Keep publishing manual until scope isolation and release claims have been verified end to end.

From the repository root, discover case names and then preview one without an account, credentials, or model calls:

```sh
node scripts/preview-dgi.mjs 08 --list
node scripts/preview-dgi.mjs 08 CASE_ID all complete
node scripts/preview-dgi.mjs 08 CASE_ID client stale
```

Replace `CASE_ID` with a case ID. The examples deliberately simulate complete, missing, stale, or conflicting evidence; never use this preview as confirmation of a real release.

Run the combined suite:

```sh
node --test tests/check-dgi-2026-008-010.mjs
```

The suite exercises registered examples, five renderings, deterministic replay, and fail-closed outcomes. It does not establish production latency, production privacy enforcement, or measured dollar savings.
