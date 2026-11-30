// Shared glossary for step-by-step narration. Each entry pairs a technical term with a plain phrase.
// Narration says the plain phrase first and the technical name once, so a learner hears both and learns the term.
// Entries apply to every problem that uses the shared step-mode workspace.
const ENTRIES = [
  { term: 'queue', plain: 'the line where the oldest item waits', technical: 'queue' },
  { term: 'stack', plain: 'the pile where the newest item sits on top', technical: 'stack' },
  { term: 'heap', plain: 'a pile that always gives back the smallest item', technical: 'min-heap' },
  { term: 'hash map', plain: 'a lookup table keyed by value', technical: 'hash map' },
  { term: 'memo', plain: 'a saved answer we can reuse', technical: 'memoization' },
  { term: 'dp', plain: 'a table of best answers for smaller pieces', technical: 'dynamic programming' },
  { term: 'prefix sum', plain: 'a running total up to each position', technical: 'prefix sum' },
  { term: 'two pointers', plain: 'two markers that move through the list', technical: 'two pointers' },
  { term: 'binary search', plain: 'halving the range that could hold the answer', technical: 'binary search' },
  { term: 'union-find', plain: 'groups that merge into one name each', technical: 'union-find' },
  { term: 'topological order', plain: 'an order where prerequisites come first', technical: 'topological order' },
  { term: 'dijkstra', plain: 'always finishing the nearest unfinished node', technical: "Dijkstra's algorithm" },
  { term: 'bfs', plain: 'exploring level by level outward', technical: 'breadth-first search' },
  { term: 'dfs', plain: 'going as deep as possible before turning back', technical: 'depth-first search' },
  { term: 'backtracking', plain: 'trying a choice and undoing it if it fails', technical: 'backtracking' },
  { term: 'monotonic stack', plain: 'a stack kept in sorted order', technical: 'monotonic stack' },
  { term: 'sliding window', plain: 'a window that slides along the list', technical: 'sliding window' },
  { term: 'relax', plain: 'checking whether a shorter route improves a distance', technical: 'relaxation' },
];

const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Finds each glossary term once in a sentence, in order of appearance.
export function glossaryTerms(text) {
  const found = [];
  const lower = String(text ?? '').toLowerCase();
  for (const entry of ENTRIES) {
    const at = lower.search(new RegExp(`\\b${escapeRegExp(entry.term)}\\b`));
    if (at >= 0) found.push({ ...entry, at });
  }
  return found.sort((a, b) => a.at - b.at);
}

// Rewrites a spoken sentence: the first use of each term says "<plain phrase>, <technical name>".
// Later uses keep the term as written, so the sentence does not repeat the explanation.
export function narrateWithGlossary(text) {
  let out = String(text ?? '');
  for (const entry of ENTRIES) {
    const pattern = new RegExp(`\\b${escapeRegExp(entry.term)}\\b`, 'i');
    if (!pattern.test(out)) continue;
    out = out.replace(pattern, () => `${entry.plain}, ${entry.technical}`);
  }
  return out;
}
