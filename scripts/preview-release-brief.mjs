import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {releaseLedger} from '../council/release-ledger.mjs';
const fixture=JSON.parse(readFileSync(new URL('../fixtures/DGI-2026-012.json',import.meta.url),'utf8'));
const audiences=["owner","client","developer","executive","changelog"];
export function preview([id, audience='all', variant='complete', ...rest]) {
  if(fixture.synthetic!==true || fixture.volume!=='DGI-V12') throw Error('Synthetic fixture required');
  if (id==='--list' && !rest.length && audience==='all' && variant==='complete') return fixture.patterns.map(p=>p.id);
  const p=fixture.patterns.find(x=>x.id===id);
  if(!p || !['all',...audiences].includes(audience) || !['complete','missing','stale','conflict'].includes(variant) || rest.length) throw Error('Use --list or <case> [audience|all] [complete|missing|stale|conflict]');
  const workspace='fictional-workspace',release=p.id;
  const members=[{repo:'first-app',revision:'revision-a',environment:'production'},{repo:'sibling-app',revision:'revision-b',environment:'production'}];
  const make=(member, stage)=>({...member,workspace,release,stage,status:'confirmed',verified:true});
  const primary=make(members[0],p.primary);
  const receipts=p.companion?[make(members[1],p.companion)]:[];
  if(variant==='complete'||variant==='conflict') receipts.push(primary);
  if(variant==='stale') receipts.push({...primary,revision:'old-revision'});
  if(variant==='conflict') receipts.push({...primary,status:'failed'});
  const state=releaseLedger({workspace,release,members,receipts});
  const ready=!state.conflict && state.rows[0].evidence[p.primary]==='confirmed';
  return {...state,verdict:ready?'candidate-for-review':'hold',next:p.next,
    copy:ready?(audience==='all'?p.views:{[audience]:p.views[audience]}):null};
}
if(process.argv[1] && fileURLToPath(import.meta.url)===process.argv[1]) {
  try { console.log(JSON.stringify(preview(process.argv.slice(2)),null,2)); }
  catch(e) { console.error(e.message); process.exitCode=1; }
}
