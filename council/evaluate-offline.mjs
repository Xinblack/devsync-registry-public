// Offline reference. Inputs here are pre-normalized fixtures, not trusted webhook objects.
export function assessEvidence({ revision, deploymentReceipt, claimsDeploy, privateMaterial, evidenceVerified, danglingReference, mixedImpactSupported = true }) {
  const deployProof = Boolean(revision && deploymentReceipt?.revision === revision &&
    deploymentReceipt.environment === 'production' && deploymentReceipt.state === 'succeeded');
  const ballots = [
    { rule: 'release-privacy', vote: privateMaterial || (claimsDeploy && !deployProof) ? 'veto' : 'pass' },
    { rule: 'evidence', vote: evidenceVerified ? 'pass' : 'abstain' },
    { rule: 'impact', vote: mixedImpactSupported ? 'pass' : 'abstain' },
    { rule: 'clarity', vote: danglingReference ? 'revise' : 'pass' },
  ];
  const has = (vote) => ballots.some((ballot) => ballot.vote === vote);
  return {
    verdict: has('veto') ? 'held-policy-block' : has('abstain') ? 'held-evidence-missing' : has('revise') ? 'held-revise' : 'ready-for-review',
    ballots, providerCalls: 0, publishAction: false,
    deployment: deployProof ? 'production-verified' : 'unverified',
  };
}
