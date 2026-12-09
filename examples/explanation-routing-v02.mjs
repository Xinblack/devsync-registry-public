// Offline reference implementation. No branch, publish, deploy, or network actions.
export function relatedExamples(examples, id, limit = 3) {
  const origin = examples.find(item => item.id === id);
  if (!origin || !Number.isInteger(limit) || limit < 1) return [];
  const tags = new Set(origin.tags);
  return examples.filter(item => item.id !== id).map(item => ({
    id: item.id,
    score: (item.topic === origin.topic ? 10 : 0) + item.tags.filter(tag => tags.has(tag)).length
      + (origin.similar.includes(item.id) ? 1 : 0),
  })).filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
    .slice(0, Math.min(limit, 5)).map(item => item.id);
}

export function responseFor(example, mode, options = {}) {
  if (!['owner', 'client', 'technical', 'release'].includes(mode) || !example?.input) return null;
  const { input } = example;
  if (!input.revision || !Array.isArray(input.sources) || !input.sources.length) return null;
  const reviewer = ['owner', 'technical'].includes(options.actor);
  if (mode !== 'client' && !reviewer) return null;
  if (mode === 'technical' && options.actor !== 'technical') return null;
  const approval = input.clientApproval;
  const approved = input.feed === 'approved-published' && approval?.revision === input.revision
    && approval.status === 'approved' && approval.audience === 'client';
  if (mode === 'client') {
    if (!example.client || options.clientAccess !== true || !(reviewer || (options.actor === 'client' && approved))) return null;
    return { summary: example.client, visibility: approved ? 'approved-client-copy' : 'review-preview' };
  }
  const deployment = input.deployment;
  const matched = deployment?.revision === input.revision && deployment?.state === 'succeeded';
  return {
    summary: example[mode],
    source: input.source,
    feed: input.feed,
    review: input.review,
    deployment: !matched ? 'unverified' : deployment.environment === 'production'
      ? 'production-verified' : deployment.environment === 'preview' ? 'preview-only' : 'unverified',
  };
}
