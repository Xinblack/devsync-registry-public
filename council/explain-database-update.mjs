// Reference only: accept normalized receipts from an authorized upstream adapter.
// Never pass raw GitHub/webhook payloads or treat a structurally valid receipt as authenticated.
const audiences = Object.freeze(['owner', 'client', 'developer', 'changelog', 'executive']);
const nonempty = (v) => typeof v === 'string' && v.trim() !== '';
const fallback = (reason, missing = []) => ({
  verdict: 'held-evidence-missing', reason, missing, summary: 'The requested outcome is not verified. Keep this as a private draft and check matching evidence.',
  providerCalls: 0, publishAction: false,
});

export function explainUpdate(packet, patterns) {
  if (packet?.privateMaterial !== false) return { ...fallback('redaction-unverified'), verdict: 'held-policy-block' };
  const pattern = patterns.find((row) => row.id === packet.intent);
  if (!pattern || !audiences.includes(packet.audience)) return fallback('unsupported-request');
  if (!nonempty(packet.repository) || !nonempty(packet.revision) || !nonempty(packet.subject) ||
      packet.environment !== pattern.environment || !Array.isArray(packet.receipts)) return fallback('scope-unverified');

  const receipts = packet.receipts.filter((receipt) => receipt && receipt.verified === true &&
    receipt.repository === packet.repository && receipt.revision === packet.revision &&
    receipt.subject === packet.subject && receipt.environment === packet.environment);
  const missing = pattern.requires.filter((kind) => !receipts.some((r) => r.kind === kind && r.status === 'confirmed'));
  const contradictory = pattern.requires.filter((kind) => receipts.some((r) => r.kind === kind && r.status !== 'confirmed'));
  if (contradictory.length) return fallback('receipt-conflict', contradictory);
  if (missing.length) return fallback('missing-matching-receipts', missing);

  return {
    verdict: 'ready-for-review', pattern: pattern.id, scope: pattern.environment,
    summary: pattern.views[packet.audience], next: pattern.next,
    providerCalls: 0, publishAction: false,
  };
}
