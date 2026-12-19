// Split the prerequisite map into chunks the mastery page loads on demand, one level at a time.
//
//   public/prerequisites/hierarchy.json              methods, domains, groups and their related groups (loads first)
//   public/prerequisites/groups/<group>.json         the group's families: name and problem list only (loads on group click)
//   public/prerequisites/families/<family>.json      one family's mini-map: its pattern tree, problem ladders and
//                                                    similar links (loads on family click)
//
// A family chunk has the same shape as the full map ({ nodes, edges, families }), so the page indexes it with
// the same code. A pattern or subpattern node that also appears in other families lists them as `alsoIn`,
// so a subnode can show where else the idea is used without loading those families.
//
// Inputs:  src/problemData/prerequisite-map.json, src/problemData/pattern-hierarchy.json
// Usage:   node scripts/build-prerequisite-chunks.mjs   (run after build-pattern-hierarchy.mjs)

import fs from 'node:fs';
import path from 'node:path';

const mapFile = path.resolve('src/problemData/prerequisite-map.json');
const hierFile = path.resolve('src/problemData/pattern-hierarchy.json');
const outDir = path.resolve('public/prerequisites');
const groupDir = path.join(outDir, 'groups');
const familyDir = path.join(outDir, 'families');

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ALSO_IN_CAP = 12;

const map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
const hier = JSON.parse(fs.readFileSync(hierFile, 'utf8'));

const nodeById = new Map(map.nodes.map(n => [n.id, n]));
const nodesByProblem = new Map();
for (const n of map.nodes) {
  if (!n.problem) continue;
  if (!nodesByProblem.has(n.problem)) nodesByProblem.set(n.problem, []);
  nodesByProblem.get(n.problem).push(n);
}
const edgesFrom = new Map();
for (const e of map.edges) {
  if (!edgesFrom.has(e.from)) edgesFrom.set(e.from, []);
  edgesFrom.get(e.from).push(e);
}

// Pattern name -> families whose problems use a pattern with that name.
const familiesByPatternName = new Map();
for (const fam of map.families) {
  const names = new Set();
  for (const num of fam.problems) for (const n of nodesByProblem.get(String(num)) || []) {
    if (n.kind === 'pattern' || n.kind === 'subpattern') names.add(slug(n.name));
  }
  for (const name of names) {
    if (!familiesByPatternName.has(name)) familiesByPatternName.set(name, []);
    familiesByPatternName.get(name).push({ id: fam.id, name: fam.name });
  }
}

const groupOfFamily = new Map();
for (const g of hier.groups) for (const f of g.families) groupOfFamily.set(f.id, g.id);

fs.rmSync(groupDir, { recursive: true, force: true });
fs.rmSync(familyDir, { recursive: true, force: true });
fs.mkdirSync(groupDir, { recursive: true });
fs.mkdirSync(familyDir, { recursive: true });

// One family's mini-map: every node and edge its problems need, nothing from other families.
function familyChunk(fam) {
  const nodes = new Map();
  const edges = [];
  const keys = new Set();
  const addEdge = e => {
    const k = `${e.type}|${e.from}|${e.to}`;
    if (keys.has(k)) return;
    keys.add(k);
    edges.push(e);
  };
  for (const num of fam.problems) {
    const pid = `problem:${num}`;
    const pn = nodeById.get(pid);
    if (pn) nodes.set(pid, pn);
    for (const n of nodesByProblem.get(String(num)) || []) {
      nodes.set(n.id, n);
      for (const e of edgesFrom.get(n.id) || []) if (e.type === 'contains' || e.type === 'mastery') addEdge(e);
    }
    for (const e of edgesFrom.get(pid) || []) {
      if (e.type !== 'similar_to' && e.type !== 'variation_of') continue;
      addEdge(e);
      const target = nodeById.get(e.to);
      if (target) nodes.set(target.id, target);
    }
  }
  const key = fam.id.slice('family:'.length);
  const root = [...nodes.values()].find(n => n.kind === 'pattern' && slug(n.name) === key);
  for (const n of [...nodes.values()]) {
    if (n.kind !== 'pattern' && n.kind !== 'subpattern') continue;
    const others = (familiesByPatternName.get(slug(n.name)) || []).filter(f => f.id !== fam.id).slice(0, ALSO_IN_CAP);
    if (others.length) nodes.set(n.id, { ...n, alsoIn: others });
  }
  const kept = edges.filter(e => nodes.has(e.from) && nodes.has(e.to));
  return {
    schemaVersion: 1,
    family: fam.id,
    root: root?.id ?? null,
    stats: { problems: fam.problems.length, nodes: nodes.size, edges: kept.length },
    nodes: [...nodes.values()],
    edges: kept,
    families: [{ id: fam.id, name: fam.name, problems: fam.problems, root: root?.id ?? null }],
  };
}

const famFile = id => `${id.slice('family:'.length)}.json`;
const familyChunkBytes = [];
const groupFamilies = new Map();
for (const fam of map.families) {
  const gid = groupOfFamily.get(fam.id) ?? 'unclassified';
  if (!groupFamilies.has(gid)) groupFamilies.set(gid, []);
  groupFamilies.get(gid).push(fam);
  const text = JSON.stringify(familyChunk(fam));
  fs.writeFileSync(path.join(familyDir, famFile(fam.id)), text);
  familyChunkBytes.push(text.length);
}

// Group chunks: just the list of families (no trees), so opening a group stays small.
for (const [gid, fams] of groupFamilies) {
  const chunk = {
    schemaVersion: 1,
    group: gid,
    families: fams.map(f => ({ id: f.id, name: f.name, problems: f.problems, file: `families/${famFile(f.id)}` })),
  };
  fs.writeFileSync(path.join(groupDir, `${gid}.json`), JSON.stringify(chunk));
}

// Hierarchy: methods, domains, groups (with counts and related groups). Families are listed in group chunks.
const relatedOf = new Map();
for (const e of hier.edges.groups) {
  for (const [a, b] of [[e.from, e.to], [e.to, e.from]]) {
    if (!relatedOf.has(a)) relatedOf.set(a, []);
    relatedOf.get(a).push({ group: b, weight: e.weight });
  }
}
const light = {
  schemaVersion: 1,
  generatedBy: 'scripts/build-prerequisite-chunks.mjs',
  stats: hier.stats,
  methods: hier.methods,
  domains: hier.domains,
  groups: hier.groups.map(g => ({
    id: g.id,
    name: g.name,
    domain: g.domain,
    familyCount: g.families.length,
    problemCount: g.problemCount,
    related: (relatedOf.get(g.id) || []).sort((a, b) => b.weight - a.weight).slice(0, 6),
  })),
  edges: hier.edges,
};
fs.writeFileSync(path.join(outDir, 'hierarchy.json'), JSON.stringify(light));

const sorted = [...familyChunkBytes].sort((a, b) => b - a);
console.log(JSON.stringify({
  hierarchyBytes: fs.statSync(path.join(outDir, 'hierarchy.json')).size,
  groupFiles: groupFamilies.size,
  familyFiles: familyChunkBytes.length,
  largestFamilyBytes: sorted[0],
  medianFamilyBytes: sorted[Math.floor(sorted.length / 2)],
  totalFamilyBytes: sorted.reduce((a, b) => a + b, 0),
}, null, 2));
