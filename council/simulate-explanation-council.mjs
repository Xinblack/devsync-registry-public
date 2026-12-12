import { explainUpdate } from './explain-database-update.mjs';

const vote = (role, decision, reason) => ({ role, decision, reason });

// Synthetic training harness only. Receipts must be normalized by a trusted adapter in a real integration.
// Policy and candidate patterns are explicit inputs; never choose a policy from the PR being explained.
export function simulateExplanationCouncil(packet, patterns) {
  const base = { mode: 'simulated-rule-council', policy: 'simulated-rule-council-v1',
    humanVotes: 0, providerCalls: 0, publishAction: false, reviewRequired: true };
  const draft = explainUpdate(packet, patterns);
  if (draft.verdict === 'held-policy-block') return {
    ...base, verdict: draft.verdict, summary: draft.summary,
    votes: [vote('Evidence', 'abstain', 'Stopped before receipt review'),
      vote('Impact', 'abstain', 'Stopped before impact review'),
      vote('Release & Privacy', 'fail', 'Public-safe redaction is unverified'),
      vote('Clarity', 'abstain', 'No candidate text emitted')],
  };

  const pattern = patterns.find(p => p.id === packet.intent);
  const evidenceOk = draft.verdict === 'ready-for-review';
  const claimOk = typeof pattern?.allowedClaim === 'string' && packet.requestedClaim === pattern.allowedClaim;
  const blocked = draft.reason === 'receipt-conflict';
  const votes = [
    vote('Evidence', evidenceOk ? 'pass' : blocked ? 'fail' : 'abstain',
      evidenceOk ? 'Required receipts match exact scope' : draft.reason),
    vote('Impact', evidenceOk ? claimOk ? 'pass' : 'fail' : 'abstain',
      !evidenceOk ? 'Effect not verified' : claimOk ? 'Claim stays within the tested effect' : 'Requested outcome exceeds the verified effect'),
    vote('Release & Privacy', evidenceOk && claimOk ? 'pass' : 'abstain',
      evidenceOk && claimOk ? 'Environment is explicit; no publishing permission is implied' : 'Do not elevate this candidate to a release claim'),
    vote('Clarity', evidenceOk ? 'pass' : 'abstain',
      evidenceOk ? 'Bounded audience rewrite and concrete next check available' : 'No verified audience rewrite available'),
  ];
  if (!evidenceOk) return { ...base, verdict: draft.verdict, reason: draft.reason,
    missing: draft.missing, summary: draft.summary, votes };
  if (!claimOk) return { ...base, verdict: 'held-rewrite-required', reason: 'claim-outside-evidence',
    summary: 'Hold the requested claim. Send the narrower rewrite to a human reviewer.',
    suggestedRewrite: draft.summary, next: draft.next, votes };
  return { ...base, verdict: 'ready-for-review', summary: draft.summary, next: draft.next, votes };
}
