import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { explainUpdate } from '../council/explain-database-update.mjs';

const audiences = ['owner', 'client', 'developer', 'executive', 'changelog'];
const volumes = new Set(['08', '09', '10', '11']);
const read = (file) => JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8'));

export function preview(args, readFixture = read) {
  const [volume, intent, audience = 'all', condition = 'complete', ...rest] = args;
  if (!volumes.has(volume) || !intent || rest.length ||
      !['all', ...audiences].includes(audience) ||
      !['complete', 'missing', 'stale', 'conflict'].includes(condition) ||
      (intent === '--list' && args.length !== 2)) {
    throw new Error('Usage: node scripts/preview-dgi.mjs <08|09|10|11> <intent|--list> [all|owner|client|developer|executive|changelog] [complete|missing|stale|conflict]');
  }
  const fixture = readFixture('fixtures/DGI-2026-0' + volume + '.json');
  if (fixture.synthetic !== true || fixture.volume !== 'DGI-V' + volume) throw new Error('This preview only accepts the bundled synthetic volume.');
  if (intent === '--list') return fixture.patterns.map(p => ({ id: p.id, environment: p.environment }));
  const pattern = fixture.patterns.find(p => p.id === intent);
  if (!pattern) throw new Error('Unknown fixture intent. Use --list to see the available cases.');
  const scope = { repository: 'fictional-preview', revision: 'candidate', subject: 'fixture', environment: pattern.environment };
  const receipts = pattern.requires.map(kind => ({ ...scope, kind, verified: true, status: 'confirmed' }));
  switch (condition) {
    case 'missing': receipts.shift(); break;
    case 'stale': receipts[0] = { ...receipts[0], revision: 'earlier-candidate' }; break;
    case 'conflict': receipts.push({ ...receipts[0], status: 'failed' }); break;
  }
  const labels = audience === 'all' ? audiences : [audience];
  return Object.fromEntries(labels.map(label => [
    label, explainUpdate({ ...scope, intent, audience: label, privateMaterial: false, receipts }, fixture.patterns),
  ]));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try { console.log(JSON.stringify(preview(process.argv.slice(2)), null, 2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
