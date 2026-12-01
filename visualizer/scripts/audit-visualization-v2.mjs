import { ADAPTERS } from '../src/components/component_v2/adapters/registry.js';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { LEARNING_CONCEPTS } from '../src/data/learningTaxonomy.js';
const catalog = JSON.parse(await readFile('public/data/leetcodeCatalog.json', 'utf8'));
const tags = new Set(LEARNING_CONCEPTS.flatMap(c => c.tags));
async function sources(path) {
  let files; try { files = await readdir(path, { withFileTypes: true }); } catch { return [] }
  return (await Promise.all(files.filter(f => !f.name.startsWith('._')).map(async f => f.isDirectory() ? sources(`${path}/${f.name}`) : /\.(jsx?|tsx?)$/.test(f.name) ? [{ path: `${path}/${f.name}`, text: await readFile(`${path}/${f.name}`, 'utf8') }] : []))).flat();
}
const records = await Promise.all(catalog.problems.map(async problem => {
  const files = await sources(`src/problems/Problem${problem.number}`);
  const text = files.map(f => f.text).join('\n');
  const imports = [...text.matchAll(/from\s+['"]([^'"]+)['"]/g)].map(m => m[1]);
  return { number: problem.number, title: problem.title, tags: problem.tags, files: files.length,
    sharedImports: [...new Set(imports.filter(i => i.includes('/shared/') || i.includes('/visualization/') || i.includes('/component_v2/')))].sort(),
    workspace: text.includes('AlgorithmWorkspace') ? 'AlgorithmWorkspace' : 'other',
    v2: imports.some(i => i.includes('/visualization/v2') || i.includes('/component_v2/')),
    sharedAdapter: ADAPTERS[String(problem.number)] ? { title: ADAPTERS[String(problem.number)].title, controls: ADAPTERS[String(problem.number)].controls, status: 'registered supporting view; unique scene preserved' } : null, goal: /goal\s*:/.test(text), question: /question\s*:/.test(text),
    signals: ['svg', 'motion', 'pointer', 'segment', 'heap', 'degree', 'canvas', 'overflow', 'slice('].filter(s => text.toLowerCase().includes(s.toLowerCase())),
    unmappedTags: problem.tags.filter(tag => !tags.has(tag)),
    review: 'Static source inventory; behavior and teaching quality require adapter review' };
}));
const sharedUsage = {};
for (const record of records) for (const component of record.sharedImports) sharedUsage[component] = (sharedUsage[component] || 0) + 1;
const report = { sharedUsage: Object.fromEntries(Object.entries(sharedUsage).sort((a,b)=>b[1]-a[1])), scope: 'Every entry in the local catalogue, not a claim of manual behavioral acceptance', count: records.length,
  sourceMissing: records.filter(r => !r.files).length, sharedWorkspace: records.filter(r => r.workspace === 'AlgorithmWorkspace').length,
  registeredSharedAdapters: records.filter(r => r.sharedAdapter).length,
  adoptedV2: records.filter(r => r.v2).length, unmappedTags: [...new Set(records.flatMap(r => r.unmappedTags))], records };
await writeFile('docs/visualization-v2-audit.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ ...report, records: undefined, sharedUsage: undefined }, null, 2));
