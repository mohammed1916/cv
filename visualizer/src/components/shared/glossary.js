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
  { term: 'adjacency list', plain: 'a list of neighbours kept for each node', technical: 'adjacency list' },
  { term: 'adjacency matrix', plain: 'a grid that marks which pairs are connected', technical: 'adjacency matrix' },
  { term: 'graph', plain: 'a set of nodes joined by edges', technical: 'graph' },
  { term: 'tree', plain: 'a connected graph with no loops', technical: 'tree' },
  { term: 'cycle', plain: 'a path that returns to where it started', technical: 'cycle' },
  { term: 'path', plain: 'a sequence of steps from one node to another', technical: 'path' },
  { term: 'shortest path', plain: 'the route with the least total cost', technical: 'shortest path' },
  { term: 'edge', plain: 'a link between two nodes', technical: 'edge' },
  { term: 'node', plain: 'a point in the structure', technical: 'node' },
  { term: 'visited', plain: 'already reached once', technical: 'visited set' },
  { term: 'visited set', plain: 'a record of nodes already reached', technical: 'visited set' },
  { term: 'root', plain: 'the top node that everything hangs from', technical: 'root' },
  { term: 'parent', plain: 'the node one level above', technical: 'parent pointer' },
  { term: 'child', plain: 'a node one level below', technical: 'child' },
  { term: 'leaf', plain: 'a node with no children', technical: 'leaf' },
  { term: 'subtree', plain: 'a node together with everything below it', technical: 'subtree' },
  { term: 'recursion', plain: 'a function calling itself on a smaller piece', technical: 'recursion' },
  { term: 'recursive', plain: 'calling itself on a smaller piece', technical: 'recursion' },
  { term: 'base case', plain: 'the simplest case we answer directly', technical: 'base case' },
  { term: 'greedy', plain: 'always taking the best choice available now', technical: 'greedy' },
  { term: 'sort', plain: 'putting items into order', technical: 'sorting' },
  { term: 'sorted', plain: 'in order from smallest to largest', technical: 'sorted' },
  { term: 'pointer', plain: 'a marker that points to a position', technical: 'pointer' },
  { term: 'index', plain: 'the position of an item in the list', technical: 'index' },
  { term: 'array', plain: 'a row of values with positions', technical: 'array' },
  { term: 'matrix', plain: 'a grid of values', technical: 'matrix' },
  { term: 'bitmask', plain: 'a number whose bits mark which items are chosen', technical: 'bitmask' },
  { term: 'bit', plain: 'a single binary digit', technical: 'bit' },
  { term: 'modulo', plain: 'the remainder after division', technical: 'modulo' },
  { term: 'gcd', plain: 'the largest number dividing both values', technical: 'greatest common divisor' },
  { term: 'cache', plain: 'a stored answer we can look up later', technical: 'cache' },
  { term: 'invariant', plain: 'a condition that stays true at every step', technical: 'invariant' },
  { term: 'amortized', plain: 'averaged over a whole run of operations', technical: 'amortized cost' },
  { term: 'complexity', plain: 'how the work grows with the input size', technical: 'complexity' },
  { term: 'sentinel', plain: 'a dummy value that marks an edge', technical: 'sentinel' },
  { term: 'linked list', plain: 'a chain of nodes each pointing to the next', technical: 'linked list' },
  { term: 'trie', plain: 'a tree that spells words one letter per level', technical: 'trie' },
  { term: 'segment tree', plain: 'a tree that answers range queries quickly', technical: 'segment tree' },
  { term: 'fenwick', plain: 'a structure that updates and sums prefixes quickly', technical: 'Fenwick tree' },
  { term: 'topological', plain: 'ordered so prerequisites come first', technical: 'topological sort' },
  { term: 'in-degree', plain: 'how many arrows point into a node', technical: 'in-degree' },
  { term: 'out-degree', plain: 'how many arrows leave a node', technical: 'out-degree' },
  { term: 'component', plain: 'a group of nodes all reachable from each other', technical: 'connected component' },
  { term: 'connected component', plain: 'a group of nodes all reachable from each other', technical: 'connected component' },
  { term: 'bridge', plain: 'an edge whose removal splits the graph', technical: 'bridge' },
  { term: 'articulation point', plain: 'a node whose removal splits the graph', technical: 'articulation point' },
  { term: 'low-link', plain: 'the earliest reachable entry time from a subtree', technical: 'low-link value' },
  { term: 'spanning tree', plain: 'a tree touching every node once', technical: 'spanning tree' },
  { term: 'minimum spanning tree', plain: 'the cheapest spanning tree', technical: 'minimum spanning tree' },
  { term: 'kruskal', plain: 'adding the cheapest edges that do not form a loop', technical: "Kruskal's algorithm" },
  { term: 'prim', plain: 'growing one tree from the cheapest edge', technical: "Prim's algorithm" },
  { term: 'bellman-ford', plain: 'relaxing every edge several times', technical: 'Bellman-Ford' },
  { term: 'flood fill', plain: 'spreading a colour to every touching cell', technical: 'flood fill' },
  { term: 'memoization', plain: 'saving each answer the first time it is computed', technical: 'memoization' },
  { term: 'state', plain: 'a snapshot of the values that matter right now', technical: 'state' },
  { term: 'transition', plain: 'the rule that moves from one state to the next', technical: 'state transition' },
  { term: 'base', plain: 'the starting value before any choice is made', technical: 'base value' },
  { term: 'greedy choice', plain: 'the choice that looks best at this moment', technical: 'greedy choice' },
  { term: 'bfs queue', plain: 'the line of nodes waiting to be visited', technical: 'BFS queue' },
  { term: 'sweep', plain: 'moving once across the list in one pass', technical: 'sweep' },
  { term: 'binary', plain: 'the base-two form of a number', technical: 'binary' },
  { term: 'overflow', plain: 'a value too large to store', technical: 'overflow' },
  { term: 'sentinel value', plain: 'a dummy value that marks a boundary', technical: 'sentinel value' },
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
