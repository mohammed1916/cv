// Build src/problemData/prerequisite-map.json from the per-problem data.
// Nodes: problems, patterns and subpatterns at any depth.
// Edges:
//   contains      problem -> top pattern, pattern -> subpattern (any depth)
//   prerequisite  subpattern -> its parent (learn the deeper idea first)
//   mastery       consecutive mastery steps within a problem (naive -> optimal)
//   variation_of / similar_to  from similar.json
// Families: patterns sharing a normalised top-level name across problems.
// Usage: node scripts/build-prerequisite-map.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src/problems');
const outFile = path.resolve('src/problemData/prerequisite-map.json');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const nodes = new Map();
const edges = [];
const families = new Map();
const titles = new Map();

const addNode = (id, data) => { if (!nodes.has(id)) nodes.set(id, { id, ...data }); return id; };
const addEdge = (type, from, to, note) => edges.push(note ? { type, from, to, note } : { type, from, to });

function walkPatterns(num, parentId, list, depth) {
  list.forEach((p, i) => {
    const id = addNode(`pattern:${num}:${depth}:${i}:${slug(p.name)}`, {
      kind: depth === 1 ? 'pattern' : 'subpattern',
      depth,
      name: p.name,
      text: p.text,
      problem: num,
    });
    addEdge('contains', parentId, id);
    if (depth > 1) addEdge('prerequisite', id, parentId);
    if (depth === 1) {
      const key = slug(p.name);
      if (!families.has(key)) families.set(key, { name: p.name, problems: new Set() });
      families.get(key).problems.add(num);
    }
    if (p.subpatterns?.length) walkPatterns(num, id, p.subpatterns, depth + 1);
  });
}

for (const dir of fs.readdirSync(root)) {
  const pf = path.join(root, dir, 'patterns.json');
  if (!fs.existsSync(pf)) continue;
  const data = JSON.parse(fs.readFileSync(pf, 'utf8'));
  const num = String(data.number ?? dir.replace('Problem', ''));
  const meta = path.join(root, dir, 'meta.js');
  const m = fs.existsSync(meta) ? fs.readFileSync(meta, 'utf8').match(/["']?title["']?\s*:\s*(['"])(.*?)\1/) : null;
  const title = m ? m[2] : `Problem ${num}`;
  titles.set(num, title);
  const qid = addNode(`problem:${num}`, { kind: 'problem', number: num, title });

  const topIds = [];
  walkPatterns(num, qid, data.patterns || [], 1);
  const ladder = (data.mastery || []).map((s, i) => ({ id: `mastery:${num}:${i}`, ...s }));
  ladder.forEach((s, i) => {
    addNode(s.id, { kind: 'mastery', name: s.name, text: s.text, order: i, problem: num });
    addEdge('contains', qid, s.id);
    if (i > 0) addEdge('mastery', ladder[i - 1].id, s.id);
  });

  const sf = path.join(root, dir, 'similar.json');
  if (fs.existsSync(sf)) {
    for (const link of JSON.parse(fs.readFileSync(sf, 'utf8')).similar || []) {
      addEdge(link.relation === 'variation_of' ? 'variation_of' : 'similar_to', qid, `problem:${link.number}`, link.pattern);
    }
  }
}

// Deduplicate edges and drop edges to problems that have no node (missing folder).
const seen = new Set();
const cleanEdges = edges.filter((e) => {
  const key = `${e.type}|${e.from}|${e.to}`;
  if (seen.has(key)) return false;
  seen.add(key);
  return nodes.has(e.from) && nodes.has(e.to) || e.type === 'similar_to' || e.type === 'variation_of' ? true : false;
});
const similarOnlyMissing = cleanEdges.filter((e) => (e.type === 'similar_to' || e.type === 'variation_of') && !nodes.has(e.to));
for (const e of similarOnlyMissing) cleanEdges.splice(cleanEdges.indexOf(e), 1);

const familyList = [...families.entries()]
  .filter(([, f]) => f.problems.size > 1)
  .map(([key, f]) => ({ id: `family:${key}`, name: f.name, problems: [...f.problems].sort((a, b) => Number(a) - Number(b)) }));

const maxDepth = Math.max(...[...nodes.values()].map((n) => n.depth ?? 0));
const out = {
  schemaVersion: 1,
  generatedBy: 'scripts/build-prerequisite-map.mjs',
  stats: { problems: [...nodes.values()].filter((n) => n.kind === 'problem').length, nodes: nodes.size, edges: cleanEdges.length, families: familyList.length, maxPatternDepth: maxDepth },
  nodes: [...nodes.values()],
  edges: cleanEdges,
  families: familyList,
};
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(out, null, 2) + '\n');
console.log(JSON.stringify(out.stats));
