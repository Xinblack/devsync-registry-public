// Pure reference. Inputs must already be authorized and verified upstream.
export const stages = ['merged','synced','published','verified'];
export function releaseLedger({workspace,release,members,receipts}) {
  const text = value => typeof value === 'string' && value.trim().length > 0;
  if (!text(workspace) || !text(release) || !Array.isArray(members) || !members.length ||
      !Array.isArray(receipts) || members.some(m=>!m || ![m.repo,m.revision,m.environment].every(text)) ||
      new Set(members.map(m=>m.repo)).size!==members.length) throw new Error('Invalid release manifest');
  const rows = members.map(({repo,revision,environment})=>{
    const scoped = receipts.filter(r=>r?.workspace===workspace && r.release===release &&
      r.repo===repo && r.revision===revision && r.environment===environment && r.verified===true);
    const evidence = Object.fromEntries(stages.map(stage=>{
      const values = new Set(scoped.filter(r=>r.stage===stage && ['confirmed','failed'].includes(r.status)).map(r=>r.status));
      return [stage,values.size>1?'conflict':([...values][0]??'unknown')];
    }));
    return {repo,revision,environment,evidence};
  });
  return { rows, conflict:rows.some(r=>Object.values(r.evidence).includes('conflict')),providerCalls:0,publishAction:false };
}
