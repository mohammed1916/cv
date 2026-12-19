// Split the prerequisite map into chunks the mastery page loads on demand, one level at a time.
//
//   public/prerequisites/hierarchy.json              methods, domains, groups and related groups (loads first)
//   public/prerequisites/groups/<group>.json         the group's families: name and problem list (loads on group click)
//   public/prerequisites/families/<family>.json      the family's head: its pattern tree, problem titles and `alsoIn`
//                                                    (loads on family click, so the tree shows at once)
//   public/prerequisites/families/<family>/p<k>.json the ladders and similar links for the next PAGE_PROBLEMS
//                                                    problems (first page loads with the head, the rest in the background)
//
// Head and pages together form the same shape as the full map ({ nodes, edges }), so the page indexes
// them with one function. A pattern or subpattern node that also appears in other families lists them as
// `alsoIn`, so a subnode can show where else the idea is used without loading those families.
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
const PAGE_PROBLEMS = 12;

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

// Adds a deduplicated edge to a list, keyed by type, from and to.
function edgeSet() {
  const keys = new Set();
  const list = [];
  return {
    add(e) {
      const k = `${e.type}|${e.from}|${e.to}`;
      if (keys.has(k)) return;
      keys.add(k);
      list.push(e);
    },
    list: () => list,
  };
}

// Head: the family's root pattern and the sub-patterns beneath it (the tree the page shows), every
// problem's title, and the contains edges within the tree. Other pattern nodes live in the problem pages.
function headOf(fam) {
  const key = fam.id.slice('family:'.length);
  const familyPatterns = new Map();
  for (const num of fam.problems) for (const n of nodesByProblem.get(String(num)) || []) {
    if (n.kind === 'pattern' || n.kind === 'subpattern') familyPatterns.set(n.id, n);
  }
  const root = [...familyPatterns.values()].find(n => n.kind === 'pattern' && slug(n.name) === key);
  // Closure of the root under contains edges: its sub-patterns, to any depth.
  const tree = new Map();
  const edges = edgeSet();
  if (root) {
    const stack = [root];
    tree.set(root.id, root);
    while (stack.length) {
      const cur = stack.pop();
      for (const e of edgesFrom.get(cur.id) || []) {
        if (e.type !== 'contains') continue;
        const child = nodeById.get(e.to);
        if (!child || (child.kind !== 'pattern' && child.kind !== 'subpattern') || tree.has(child.id)) continue;
        tree.set(child.id, child);
        edges.add(e);
        stack.push(child);
      }
    }
  }
  const nodes = new Map(tree);
  for (const num of fam.problems) {
    const pid = `problem:${num}`;
    const pn = nodeById.get(pid);
    if (pn) nodes.set(pid, pn);
  }
  for (const n of [...tree.values()]) {
    const others = (familiesByPatternName.get(slug(n.name)) || []).filter(f => f.id !== fam.id).slice(0, ALSO_IN_CAP);
    if (others.length) nodes.set(n.id, { ...n, alsoIn: others });
  }
  const kept = edges.list().filter(e => nodes.has(e.from) && nodes.has(e.to));
  return {
    schemaVersion: 1,
    family: fam.id,
    root: root?.id ?? null,
    pageSize: PAGE_PROBLEMS,
    pages: Math.ceil(fam.problems.length / PAGE_PROBLEMS),
    stats: { problems: fam.problems.length, nodes: nodes.size, edges: kept.length },
    nodes: [...nodes.values()],
    edges: kept,
    families: [{ id: fam.id, name: fam.name, problems: fam.problems, root: root?.id ?? null }],
  };
}

// One page: the ladders and similar links for a slice of the family's problems.
function pageOf(fam, nums) {
  const nodes = new Map();
  const edges = edgeSet();
  for (const num of nums) {
    const pid = `problem:${num}`;
    const pn = nodeById.get(pid);
    if (pn) nodes.set(pid, pn);
    for (const n of nodesByProblem.get(String(num)) || []) {
      if (n.kind !== 'mastery') continue;
      nodes.set(n.id, n);
      for (const e of edgesFrom.get(n.id) || []) if (e.type === 'mastery') edges.add(e);
      for (const e of edgesFrom.get(pid) || []) if (e.type === 'contains' && e.to === n.id) edges.add(e);
    }
    for (const e of edgesFrom.get(pid) || []) {
      if (e.type !== 'similar_to' && e.type !== 'variation_of') continue;
      edges.add(e);
      const target = nodeById.get(e.to);
      if (target) nodes.set(target.id, target);
    }
  }
  const kept = edges.list().filter(e => nodes.has(e.from) && nodes.has(e.to) || e.type === 'similar_to' || e.type === 'variation_of');
  return { schemaVersion: 1, family: fam.id, problems: nums, nodes: [...nodes.values()], edges: kept };
}

const famFile = id => `${id.slice('family:'.length)}.json`;
const headBytes = [];
const pageBytes = [];
const groupFamilies = new Map();
for (const fam of map.families) {
  const gid = groupOfFamily.get(fam.id) ?? 'unclassified';
  if (!groupFamilies.has(gid)) groupFamilies.set(gid, []);
  groupFamilies.get(gid).push(fam);

  const head = headOf(fam);
  const headText = JSON.stringify(head);
  fs.writeFileSync(path.join(familyDir, famFile(fam.id)), headText);
  headBytes.push(headText.length);

  const pageDir = path.join(familyDir, famFile(fam.id).replace(/\.json$/, ''));
  if (fam.problems.length) fs.mkdirSync(pageDir, { recursive: true });
  for (let k = 0; k < head.pages; k++) {
    const nums = fam.problems.slice(k * PAGE_PROBLEMS, (k + 1) * PAGE_PROBLEMS);
    const text = JSON.stringify(pageOf(fam, nums));
    fs.writeFileSync(path.join(pageDir, `p${k}.json`), text);
    pageBytes.push(text.length);
  }
}

// Group chunks: the list of families (no trees), so opening a group stays small.
for (const [gid, fams] of groupFamilies) {
  const chunk = {
    schemaVersion: 1,
    group: gid,
    families: fams.map(f => ({ id: f.id, name: f.name, problems: f.problems, file: `families/${famFile(f.id)}` })),
  };
  fs.writeFileSync(path.join(groupDir, `${gid}.json`), JSON.stringify(chunk));
}

// Hierarchy: methods, domains, groups (with counts and related groups).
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

const sorted = [...headBytes].sort((a, b) => b - a);
const pageSorted = [...pageBytes].sort((a, b) => b - a);
console.log(JSON.stringify({
  hierarchyBytes: fs.statSync(path.join(outDir, 'hierarchy.json')).size,
  groupFiles: groupFamilies.size,
  familyHeadFiles: headBytes.length,
  largestHeadBytes: sorted[0],
  medianHeadBytes: sorted[Math.floor(sorted.length / 2)],
  pageFiles: pageBytes.length,
  largestPageBytes: pageSorted[0],
  medianPageBytes: pageSorted[Math.floor(pageSorted.length / 2)],
}, null, 2));
