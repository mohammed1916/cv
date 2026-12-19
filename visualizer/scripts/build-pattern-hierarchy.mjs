// Build the higher levels above the pattern families in src/problemData/prerequisite-map.json.
//
//   family (678, from the map)  ->  group (~40)  ->  domain (~12)  ->  method (5)
//
// Each family is assigned to one group by ordered keyword rules over its name (first match wins).
// Groups belong to a domain, and domains belong to a method. Edges between nodes at each level
// are weighted by how many problems touch both nodes, plus the similar_to/variation_of edges
// between their families.
//
// Output: src/problemData/pattern-hierarchy.json
// Usage:  node scripts/build-pattern-hierarchy.mjs

import fs from 'node:fs';
import path from 'node:path';

const mapFile = path.resolve('src/problemData/prerequisite-map.json');
const outFile = path.resolve('src/problemData/pattern-hierarchy.json');

// ---- Methods (top level) -------------------------------------------------------------
const METHODS = [
  { id: 'scan-pointers', name: 'Scanning and pointers' },
  { id: 'search-structure', name: 'Search and structure' },
  { id: 'dynamic-programming', name: 'Dynamic programming' },
  { id: 'math-bits', name: 'Math and bits' },
  { id: 'specialised', name: 'Strings, SQL and design' },
];

// ---- Domains (level 3) ---------------------------------------------------------------
const DOMAINS = [
  { id: 'single-pass', name: 'Single pass and running state', method: 'scan-pointers' },
  { id: 'pointers-windows', name: 'Pointers and windows', method: 'scan-pointers' },
  { id: 'prefix-aggregation', name: 'Prefix sums and aggregation', method: 'scan-pointers' },
  { id: 'graphs', name: 'Graphs', method: 'search-structure' },
  { id: 'trees', name: 'Trees', method: 'search-structure' },
  { id: 'search-order', name: 'Searching and ordering', method: 'search-structure' },
  { id: 'counting-hashing', name: 'Counting and hashing', method: 'search-structure' },
  { id: 'linked-stacks', name: 'Linked lists, stacks and heaps', method: 'search-structure' },
  { id: 'dp', name: 'Dynamic programming', method: 'dynamic-programming' },
  { id: 'number-theory', name: 'Number theory and combinatorics', method: 'math-bits' },
  { id: 'bits', name: 'Bit manipulation', method: 'math-bits' },
  { id: 'arithmetic', name: 'Arithmetic and simulation', method: 'math-bits' },
  { id: 'strings', name: 'Strings and parsing', method: 'specialised' },
  { id: 'sql-design', name: 'SQL and state design', method: 'specialised' },
  { id: 'other', name: 'Unclassified', method: 'specialised' },
];

// ---- Groups (level 2): ordered rules, first match wins ----------------------------------
const GROUPS = [
  // Graphs
  { id: 'shortest-paths', name: 'Shortest paths', domain: 'graphs', rx: /dijkstra|shortest path|0-1 bfs|bellman|floyd-warshall/ },
  { id: 'bfs', name: 'Breadth-first search', domain: 'graphs', rx: /bfs|breadth|level[- ]order|by level|by layers|layer bfs|level bfs|multi-source|grid bfs|state bfs|bfs on/ },
  { id: 'dfs-graph', name: 'Depth-first search', domain: 'graphs', rx: /dfs|depth-first|with path|with depth|pruned dfs|cycle detection|graph traversal/ },
  { id: 'union-find', name: 'Union-find and components', domain: 'graphs', rx: /union-find|union find|components?\b|connectivity|kruskal|flood fill/ },
  { id: 'topological', name: 'Topological ordering', domain: 'graphs', rx: /topolog|peeling/ },
  { id: 'grid', name: 'Grid traversal', domain: 'graphs', rx: /grid|direction vectors|row and column/ },
  // Trees
  { id: 'tree-dfs', name: 'Tree traversal and subtree results', domain: 'trees', rx: /tree|subtree|root|post-?order|pre-?order|bst|descent|in-?order|middle as root|parent map|parent pointers|depth and node|return depth/ },
  { id: 'trie-segment', name: 'Tries and range structures', domain: 'trees', rx: /trie|fenwick|segment tree|binary trie|reversed trie/ },
  // Searching and ordering
  { id: 'binary-search', name: 'Binary search', domain: 'search-order', rx: /binary search|bisect|lower bound|search from square root|quickselect|feasibility|on the answer|on answer|on value|on slope|on count|on length|per row|alternative/ },
  { id: 'sorting', name: 'Sorting and comparison', domain: 'search-order', rx: /sort|ordering|tie|rearrang|rank|ratio|composite|next permutation|patience|counting sort|dense ranking|coordinate/ },
  { id: 'greedy', name: 'Greedy choice', domain: 'search-order', rx: /greedy|exchange|cover|placement|pairing|cuts|construction|smallest|leftmost|from smallest|by frequency|by value|triangle inequality|candidate elimination|verification pass|early stop|early exit|early failure|sweep|interval|merge spans|merge/ },
  // Linked lists, stacks, heaps
  { id: 'linked', name: 'Linked lists and cycles', domain: 'linked-stacks', rx: /linked|cycle|floyd|fast|slow|in-place reversal|head|dummy|reverse iteration/ },
  { id: 'stack', name: 'Monotonic stacks and deques', domain: 'linked-stacks', rx: /monotonic|stack|deque|pending|cancellation|spans|boundar/ },
  { id: 'heap', name: 'Heaps and top-k', domain: 'linked-stacks', rx: /heap|top-k|top-two|k selection|lazy deletion|bounded|size-k|max-heap|min-heap|bucket/ },
  // Pointers and windows
  { id: 'two-pointers', name: 'Two pointers', domain: 'pointers-windows', rx: /two[- ]pointer|converging|inward|pointer|two heaps|middle/ },
  { id: 'sliding-window', name: 'Sliding windows', domain: 'pointers-windows', rx: /window|sliding|shrink|expanding|fixed-size|fixed window|variable/ },
  // Prefix and aggregation
  { id: 'prefix', name: 'Prefix sums and differences', domain: 'prefix-aggregation', rx: /prefix|suffix|difference|running total|running sum|accumulate|cumulative|delta|sum equations|window sum|rolling sum/ },
  { id: 'extremes', name: 'Running extremes', domain: 'prefix-aggregation', rx: /running max|running min|max|min|extreme|kadane|best|peak|track/ },
  { id: 'counting-aggregate', name: 'Frequency and group counting', domain: 'counting-hashing', rx: /count|frequency|tally|group|distinct|membership|hash|seen|first occurrence|last occurrence|index|value|set|lookup|counter/ },
  // Dynamic programming
  { id: 'bitmask-dp', name: 'Bitmask DP', domain: 'dp', rx: /bitmask dp|bitmask state|bitmask enumeration|bitmask encoding|subset enumeration|meet in the middle/ },
  { id: 'interval-dp', name: 'Interval and partition DP', domain: 'dp', rx: /interval|partition|split dp|palindrome table|two-string|dp over states/ },
  { id: 'sequence-dp', name: 'Sequence and state DP', domain: 'dp', rx: /dynamic programming|dp|recurrence|memo|take or skip|subset-sum|row dp|grid dp|two-state|state machine|probability|rolling|win\/lose|minimax|knapsack|backward|prefix dp|bottom-up|recursion|recursive|reduce to a smaller|subproblem|divide and conquer|binary lifting|offline queries/ },
  // Number theory and combinatorics
  { id: 'number-theory', name: 'Number theory', domain: 'number-theory', rx: /modular|modulo|gcd|euclid|bezout|divisor|prime|sieve|remainder|base conversion|digit|popcount|parity|factorial/ },
  { id: 'combinatorics', name: 'Combinatorics and counting paths', domain: 'number-theory', rx: /combinat|binomial|permutation|stars and bars|inclusion|complement counting|contribution|pair enumeration|submask/ },
  // Bits
  { id: 'bit-ops', name: 'Bitwise operations', domain: 'bits', rx: /bit|xor|mask|parity|shift|all-ones|popcount/ },
  // Arithmetic and simulation
  { id: 'formulas', name: 'Formulas and identities', domain: 'arithmetic', rx: /formula|closed form|arithmetic|series|identity|date|leap|round|ceiling|division|triangle|chebyshev|manhattan|distance|triangular|rounding|overflow|safe|wraparound|digit sum|digit count/ },
  { id: 'simulation', name: 'Direct simulation and case analysis', domain: 'arithmetic', rx: /simulat|case|process|step|exchange simulation|design|stateful|per-operation|mark|apply|rebuild|output|null|enumerat|brute force|backtrack|choose|undo|pruning|pruned|exhaust/ },
  // Strings
  { id: 'string-scan', name: 'String scanning and parsing', domain: 'strings', rx: /string|character|letter|token|parse|parser|palindrome|expand around|concatenation|trim|leading zero|ignore other|run[- ]length|run scan|run lengths|streak|match|mismatch|column scan|single pass|linear scan|linear sweep|run/ },
  // SQL and design
  { id: 'sql', name: 'SQL joins and aggregation', domain: 'sql-design', rx: /join|self-join|anti-join|cross join|having|conditional aggregation|conditional average|group count|sql|case expression|case classification/ },
  // Single pass
  { id: 'single-pass', name: 'Single pass with running state', domain: 'single-pass', rx: /single pass|one pass|running state|running variables|rolling variables|rolling state|single scan|scan|track extremes|state tracking|rolling/ },
  // Array edits (last, so earlier rules win)
  { id: 'array-edit', name: 'In-place array edits and filters', domain: 'single-pass', rx: /swap|in place|skip dup|duplicate|filter|range|length|remove|hold\/free|old-to-new|median|adjacent pair|rejection|collisions/ },
];

const UNCLASSIFIED = { id: 'unclassified', name: 'Unclassified', domain: 'other' };

function classify(name) {
  const lower = name.toLowerCase();
  for (const g of GROUPS) if (g.rx.test(lower)) return g;
  return UNCLASSIFIED;
}

// ---- Build ------------------------------------------------------------------------------
const map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
const familyGroup = new Map();   // family id -> group id
const groupFamilies = new Map(); // group id -> [family]
const groupProblems = new Map(); // group id -> Set(problem number)
const groupsByid = new Map([...GROUPS, UNCLASSIFIED].map(g => [g.id, g]));

for (const fam of map.families) {
  const g = classify(fam.name);
  familyGroup.set(fam.id, g.id);
  if (!groupFamilies.has(g.id)) groupFamilies.set(g.id, []);
  groupFamilies.get(g.id).push(fam);
  if (!groupProblems.has(g.id)) groupProblems.set(g.id, new Set());
  for (const p of fam.problems) groupProblems.get(g.id).add(String(p));
}

// Co-occurrence edges between two levels: nodes A and B are linked by the number of problems
// that touch both. Families' similar_to/variation_of edges are added to the family-level count.
function coOccurrence(keyOf, problemsOf) {
  const weight = new Map();
  const problems = new Map();
  for (const fam of map.families) {
    for (const p of fam.problems) {
      const key = keyOf(fam);
      if (!problems.has(p)) problems.set(p, new Set());
      problems.get(p).add(key);
    }
  }
  for (const keys of problems.values()) {
    const list = [...keys].sort();
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const k = `${list[i]}|${list[j]}`;
      weight.set(k, (weight.get(k) ?? 0) + 1);
    }
  }
  return weight;
}

const similarWeight = new Map();
const famById = new Map(map.families.map(f => [f.id, f]));
for (const e of map.edges ?? []) {
  if (e.type !== 'similar_to' && e.type !== 'variation_of') continue;
  const a = familyGroup.get(e.from), b = familyGroup.get(e.to);
  if (!a || !b || a === b) continue;
  const k = [a, b].sort().join('|');
  similarWeight.set(k, (similarWeight.get(k) ?? 0) + 1);
}

function edgesOf(weight, extra = new Map()) {
  const merged = new Map(weight);
  for (const [k, v] of extra) merged.set(k, (merged.get(k) ?? 0) + v);
  return [...merged.entries()]
    .map(([k, w]) => { const [from, to] = k.split('|'); return { from, to, weight: w }; })
    .sort((x, y) => y.weight - x.weight);
}

const groupEdges = edgesOf(coOccurrence(f => familyGroup.get(f.id)), similarWeight);
const domainOf = g => groupsByid.get(g)?.domain;
const domainEdges = edgesOf(coOccurrence(f => domainOf(familyGroup.get(f.id))));
const methodOf = d => DOMAINS.find(x => x.id === d)?.method;
const methodEdges = edgesOf(coOccurrence(f => methodOf(domainOf(familyGroup.get(f.id)))));

const out = {
  schemaVersion: 1,
  generatedBy: 'scripts/build-pattern-hierarchy.mjs',
  stats: {
    families: map.families.length,
    groups: GROUPS.length + 1,
    domains: DOMAINS.length,
    methods: METHODS.length,
    unclassifiedFamilies: groupFamilies.get('unclassified')?.length ?? 0,
  },
  methods: METHODS.map(m => ({ ...m, domains: DOMAINS.filter(d => d.method === m.id).map(d => d.id) })),
  domains: DOMAINS.map(d => ({
    ...d,
    groups: [...GROUPS, UNCLASSIFIED].filter(g => g.domain === d.id).map(g => g.id),
    problems: [...new Set([...groupProblems.entries()].filter(([g]) => groupsByid.get(g)?.domain === d.id).flatMap(([, s]) => [...s]))].length,
  })),
  groups: [...GROUPS, UNCLASSIFIED].map(g => ({
    id: g.id,
    name: g.name,
    domain: g.domain,
    families: (groupFamilies.get(g.id) ?? []).map(f => ({ id: f.id, name: f.name, problems: f.problems.length })),
    problemCount: groupProblems.get(g.id)?.size ?? 0,
  })),
  edges: { groups: groupEdges, domains: domainEdges, methods: methodEdges },
};

fs.writeFileSync(outFile, JSON.stringify(out, null, 1));
console.log(JSON.stringify({ ...out.stats, groupEdges: groupEdges.length, domainEdges: domainEdges.length, methodEdges: methodEdges.length }, null, 2));
