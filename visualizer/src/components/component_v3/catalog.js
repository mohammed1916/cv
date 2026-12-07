// component_v3 catalogue: every adopted shared visual (component_v2) described as plain data, so code that is
// not a hand-written problem page (the playground's JS `viz.view`, Python `viz_view`, the playground AI and
// WebMCP) can draw any of them. Pure JS: no React, safe in workers, node tests and AI prompts.
//
// Props are the loose, data-only v3 shapes. normalize.js turns them into each component's real props
// (function props, derived ops, layouts), so authors never pass functions.

export const VIEW_GROUPS = Object.freeze({
  sequence: 'Arrays, strings and pointers',
  collection: 'Stacks, queues, heaps and hash maps',
  grid: 'Grids, matrices and DP tables',
  graph: 'Graphs and union-find',
  tree: 'Trees, tries and range trees',
  list: 'Linked lists',
  geometry: 'Intervals and geometry',
})

const c = (name, group, summary, use, props, required, example) => Object.freeze({ name, group, summary, use, props, required, example })

export const VIEW_CATALOG = Object.freeze([
  // Sequences
  c('IndexedSequence', 'sequence', 'Array cells with indices, one active cell and a role caption per cell.', ['array scans', 'prefix sums', 'counting'],
    { values: 'array', active: 'index of the current cell', roles: '{index: caption} or array of captions', label: 'string', indexOffset: 'number shown for index 0 (default 0)' },
    ['values'], { label: 'nums', values: [2, 7, 11, 15], active: 1, roles: { 0: 'seen', 1: 'current' } }),
  c('PointerRail', 'sequence', 'Array with named pointers above cells, an optional search window and highlighted cells.', ['two pointers', 'sliding window', 'binary search'],
    { values: 'array', pointers: '{name: index} or [{label, index, tone?}]', range: '[lo, hi] window', highlight: '[index]', title: 'string', note: 'string' },
    ['values'], { title: 'Two pointers', values: [1, 2, 4, 7, 11], pointers: { left: 0, right: 4 }, range: [0, 4] }),
  c('PointerStateBand', 'sequence', 'One-line band naming a pointer pair and its values (low/high, left/right, start/end, i/j).', ['binary search', 'two pointers'],
    { low: 'number', high: 'number', left: 'number', right: 'number', start: 'number', end: 'number', i: 'number', j: 'number', phase: "'move left' or 'move right'" },
    [], { left: 0, right: 5, phase: 'move right' }),
  c('CharacterComparison', 'sequence', 'Two characters compared side by side with their indices and a match verdict.', ['palindromes', 'string matching'],
    { leftIndex: 'number', leftChar: 'string', rightIndex: 'number', rightChar: 'string', isMatch: 'boolean (derived when omitted)', leftTag: 'string', rightTag: 'string' },
    ['leftChar', 'rightChar'], { leftIndex: 0, leftChar: 'r', rightIndex: 6, rightChar: 'r' }),
  c('CompareStrip', 'sequence', 'A comparison sentence: left value, operator, right value and the verdict.', ['greedy choices', 'binary search checks'],
    { left: '{label, value}', right: '{label, value}', op: "'<' | '<=' | '>' | '>=' | '=' | '≠'", verdict: 'string' },
    [], { left: { label: 'sum', value: 9 }, right: { label: 'target', value: 9 }, op: '=', verdict: 'Found the pair.' }),
  c('AnswerRangeBar', 'sequence', 'Binary search on the answer: the range still possible, the probe and its verdict.', ['binary search on answer'],
    { min: 'number', max: 'number', low: 'number', high: 'number', probe: 'number', verdict: "'feasible' | 'infeasible' | string", title: 'string' },
    ['low', 'high'], { min: 1, max: 20, low: 5, high: 12, probe: 8, verdict: 'feasible' }),
  c('FlatIndexBounds', 'sequence', 'A flattened search space (such as a matrix searched as one array) with lo, mid and hi.', ['binary search in a matrix'],
    { values: 'array', length: 'number when values are omitted', lo: 'number', hi: 'number', mid: 'number', label: 'string' },
    [], { values: [1, 3, 5, 7, 10, 11, 16, 20], lo: 0, hi: 7, mid: 3 }),
  c('PrefixChain', 'sequence', 'Running prefix products that restart after a zero.', ['product of last k numbers'],
    { values: 'array of numbers', query: '{k}', title: 'string' }, ['values'], { values: [3, 0, 2, 5, 4], query: { k: 2 } }),
  c('SubsequencePath', 'sequence', 'A chosen subsequence drawn as a path, with the index gap between picks.', ['subsequence DP', 'LIS reconstruction'],
    { values: 'array of numbers', indices: 'chosen indices in order', minGap: 'number' }, ['values', 'indices'], { values: [10, 9, 2, 5, 3, 7, 101, 18], indices: [2, 3, 5, 6], minGap: 1 }),
  c('RecordStateTable', 'sequence', 'A small table of records with one active row.', ['simulation state', 'per-item bookkeeping'],
    { columns: '[string]', rows: '[[cell]] or [{column: cell}]', activeRow: 'index', label: 'string' }, ['rows'],
    { label: 'Tasks', columns: ['task', 'start', 'end'], rows: [['A', 0, 3], ['B', 2, 5]], activeRow: 1 }),
  c('FrequencyCountTable', 'sequence', 'Key → count table with the key just changed.', ['counting', 'anagrams', 'majority element'],
    { entries: '{key: count} or [[key, count]]', active: 'key', title: 'string' }, ['entries'], { title: 'count', entries: { a: 2, b: 1 }, active: 'a' }),
  c('FrequencyComparison', 'sequence', 'Two count tables side by side (need vs have), showing which keys are satisfied.', ['minimum window substring', 'anagram windows'],
    { left: '{key: count}', right: '{key: count}', leftTitle: 'string', rightTitle: 'string' }, ['left', 'right'], { left: { a: 1, b: 1 }, right: { a: 1, b: 0 }, leftTitle: 'Need', rightTitle: 'Have' }),

  // Collections
  c('StackOperationView', 'collection', 'A stack drawn bottom to top, with the values just popped.', ['monotonic stack', 'parentheses'],
    { items: 'array, bottom first', popped: '[value] or [{name, value}]', label: 'string' }, ['items'], { label: 'stack', items: [1, 3], popped: [5] }),
  c('StackqView', 'collection', 'Stacks, queues and deques with their open ends; new items and removed items are found by comparing with the previous step.', ['BFS queue', 'monotonic deque', 'two stacks'],
    { lanes: '[{name, kind: stack|queue|deque, items: [value]}]', stack: 'array shortcut', queue: 'array shortcut', deque: 'array shortcut' }, [],
    { lanes: [{ name: 'window', kind: 'deque', items: [5, 3, 1] }] }),
  c('HeapView', 'collection', 'Binary heap as a tree and as its array, with each push and pop explained when ops are given or found by comparing steps.', ['priority queue', 'top k', 'merge k lists', 'Dijkstra'],
    { items: 'heap array in heap order (a heapq list)', order: "'min' | 'max'", compare: '[index]', ops: "[{type:'push'|'pop', value}] optional", title: 'string' }, ['items'],
    { title: 'min-heap', items: [1, 3, 2, 7, 4], order: 'min' }),
  c('HeapTreeView', 'collection', 'A level-order array (heap or BST) drawn as a tree by level, with marks per index.', ['heaps', 'complete trees'],
    { values: 'array in level order (null for gaps)', marks: "{index: 'path'|'visited'|'chosen'|'best'|'current'}" }, ['values'],
    { values: [8, 4, 12, 2, 6, null, 14], marks: { 0: 'path', 1: 'current' } }),
  c('HashMapView', 'collection', 'Hash maps and sets with their entries; inserts, updates and deletes are found by comparing steps.', ['two sum', 'seen sets', 'grouping'],
    { maps: '[{name, entries: {key: value} or [[key, value]], isSet?}]', map: 'object shortcut', set: 'array shortcut', name: 'string for the shortcut' }, [],
    { maps: [{ name: 'seen', entries: { 2: 0, 7: 1 }, keyLabel: 'value', valueLabel: 'index' }] }),

  // Grids
  c('MatrixGrid', 'grid', 'A matrix with an active cell, highlighted and dimmed cells, and coordinates.', ['matrix search', 'spiral', 'rotation'],
    { matrix: '[[cell]]', activeCell: '[r, c]', foundCell: '[r, c]', highlightedCells: '[[r, c]]', dimmedCells: '[[r, c]]', label: 'string' }, ['matrix'],
    { label: 'matrix', matrix: [[1, 2, 3], [4, 5, 6]], activeCell: [1, 1], highlightedCells: [[0, 1]] }),
  c('GridBoard', 'grid', 'A board of cells with a role per cell (islands, flood fill, N-Queens).', ['grid DFS/BFS', 'flood fill', 'backtracking boards'],
    { grid: '[[cell]]', roles: "{'r,c': role} with role current|visited|frontier|blocked|found|path", label: 'string' }, ['grid'],
    { label: 'island', grid: [['1', '1', '0'], ['0', '1', '0']], roles: { '0,0': 'visited', '1,1': 'current' } }),
  c('PagedGrid', 'grid', 'A large grid shown a page at a time, with a role per cell.', ['large boards', 'game of life'],
    { grid: '[[cell]]', roles: "{'r,c': role}", label: 'string' }, ['grid'], { label: 'board', grid: [[0, 1, 0], [0, 0, 1], [1, 1, 1]], roles: { '1,2': 'current' } }),
  c('DistanceMatrixView', 'grid', 'A distance or reachability matrix (∞ shown for unreachable) with an active cell and an optional queue.', ['Floyd–Warshall', '0-1 BFS', 'multi-source BFS'],
    { matrix: '[[number|null|Infinity]]', activeCell: '[r, c]', highlightedCells: '[[r, c]]', queue: '[value]', queueLabel: 'string', label: 'string' }, ['matrix'],
    { label: 'dist', matrix: [[0, 3, null], [3, 0, 1], [null, 1, 0]], activeCell: [0, 2], highlightedCells: [[0, 1], [1, 2]] }),
  c('RecurrenceGrid', 'grid', 'A DP table window that follows the current cell, with a role per cell.', ['2D DP', 'LCS', 'edit distance'],
    { values: '[[cell]]', row: 'current row', column: 'current column', rowLabels: '[string]', columnLabels: '[string]', roles: "{'r,c': role}", label: 'string' }, ['values'],
    { label: 'dp', values: [[0, 0, 0], [0, 1, 1], [0, 1, 2]], row: 2, column: 2, roles: { '1,1': 'source', '2,2': 'current' } }),
  c('DPDependencyView', 'grid', 'One DP transition: the target cell, the cells it reads, which one was chosen, the recurrence and why.', ['any DP: linear, grid, interval, bitmask, knapsack'],
    { shape: "'linear' | 'grid' | 'interval' | 'bitmask' | 'knapsack'", values: '1D array for linear/bitmask, else 2D', target: 'index or [r, c]', sources: '[{cell, note?, chosen?}]', recurrence: 'string', why: 'string', title: 'string' }, ['values', 'target'],
    { title: 'Climbing stairs', shape: 'linear', values: [1, 1, 2, 3, null], target: 4, sources: [{ cell: 3, note: 'one step' }, { cell: 2, note: 'two steps' }], recurrence: 'dp[i] = dp[i-1] + dp[i-2]' }),
  c('GridRayOverlay', 'grid', 'Rays drawn between grid cells over a board (attackers in N-Queens, DP dependency arrows).', ['N-Queens', 'DP dependencies'],
    { grid: '[[cell]] or rows/cols', rays: '[{from: [r, c], to: [r, c], color?}]' }, ['rays'],
    { grid: [['Q', '.', '.', '.'], ['.', '.', '.', '.'], ['.', '.', '.', '.'], ['.', '.', '.', '.']], rays: [{ from: [0, 0], to: [3, 3] }, { from: [0, 0], to: [3, 0] }] }),

  // Graphs
  c('GraphTraversalView', 'graph', 'BFS/DFS on a graph or grid: current node, neighbour, visited set, frontier (queue or stack) and finished nodes.', ['BFS', 'DFS', 'topological sort', 'grid BFS'],
    { n: 'node count', edges: '[[u, v]]', adjacency: 'adjacency list or dict (instead of edges)', directed: 'boolean', labels: '[string]', current: 'node', neighbour: 'node', visited: '[node]', frontier: '[node]', frontierKind: "'queue' | 'stack'", done: '[node]', tags: '{node: text}', grid: '[[cell]] for grid graphs (nodes are r*cols+c)', title: 'string' }, [],
    { title: 'BFS', n: 5, edges: [[0, 1], [0, 2], [1, 3], [2, 4]], current: 1, visited: [0, 1, 2], frontier: [2, 3], frontierKind: 'queue' }),
  c('WeightedGraphView', 'graph', 'Weighted graph with distances, settled nodes, the priority queue and edge states (Dijkstra, Prim, Kruskal, Bellman-Ford).', ['Dijkstra', 'Prim', 'Kruskal', 'Bellman-Ford'],
    { labels: '[string] or n', edges: '[[u, v, w]]', directed: 'boolean', dist: '[number|null|Infinity]', settled: '[node] or [boolean]', active: 'node', pq: '[value]', chosen: '[edge index]', rejected: '[edge index]', total: 'number', title: 'string' }, ['edges'],
    { title: 'Dijkstra', n: 4, edges: [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5]], directed: true, dist: [0, 3, 1, null], settled: [0, 2], active: 1, pq: ['(3, 1)', '(8, 3)'] }),
  c('DisjointSetView', 'graph', 'Union-find: the parent array and the forest of sets; unions and path compression are found by comparing steps.', ['union-find', 'Kruskal', 'connected components', 'accounts merge'],
    { parent: '[index]', size: '[number] (derived when omitted)', labels: '[string]', ops: 'optional explicit find/union ops' }, ['parent'],
    { parent: [0, 0, 1, 3, 3], size: [3, 1, 1, 2, 1] }),
  c('StateTransitionDiagram', 'graph', 'States and labelled transitions (state machines, DP states, parsing automata); nodes are laid out in a circle when x/y are omitted.', ['state machines', 'stock DP states', 'regex/automata'],
    { nodes: '[{id, label?, sub?, x?, y?, active?}] or [id]', edges: '[{from, to, label?, active?}]', active: 'id of the current state', title: 'string' }, ['nodes'],
    { title: 'Stock states', nodes: ['hold', 'sold', 'rest'], edges: [{ from: 'rest', to: 'hold', label: 'buy' }, { from: 'hold', to: 'sold', label: 'sell' }, { from: 'sold', to: 'rest', label: 'cooldown' }], active: 'hold' }),

  // Trees
  c('BinaryTreeView', 'tree', 'Binary tree with a state and a caption per node.', ['tree DFS', 'BST search', 'path sums'],
    { root: 'nested {val, left, right} (a TreeNode)', values: 'level-order list with null gaps (instead of root)', states: "{node value or path: 'current'|'visited'|'found'|...}", labels: '{node value or path: caption}', label: 'string' }, [],
    { values: [4, 2, 7, 1, 3], states: { 2: 'current', 4: 'visited' }, labels: { 2: 'here' } }),
  c('BinaryTreeLane', 'tree', 'Binary tree with roles and short tags per node.', ['tree recursion', 'diameter', 'LCA'],
    { root: 'nested {val, left, right}', values: 'level-order list', roles: "{node value: 'active'|'visited'|'match'|'pruned'}", tags: '{node value: text}', title: 'string', note: 'string' }, [],
    { values: [3, 9, 20, null, null, 15, 7], roles: { 20: 'active', 3: 'visited' }, tags: { 20: 'depth 2' } }),
  c('TreeTraversalView', 'tree', 'Binary tree traversal markers: current, done, stacked, pushed.', ['iterative traversal', 'Morris traversal'],
    { root: 'nested {val, left, right}', values: 'level-order list', markers: "{node value: 'current'|'done'|'stacked'|'pushed'}", label: 'string' }, [],
    { values: [1, 2, 3, 4, 5], markers: { 1: 'done', 2: 'current', 3: 'stacked' } }),
  c('TreeDiagram', 'tree', 'Tree level-order traversal state: current, visited and queued nodes.', ['level order BFS', 'right side view'],
    { root: 'nested {val, left, right}', values: 'level-order list', active: '[node value]', visited: '[node value]', queued: '[node value]' }, [],
    { values: [3, 9, 20, null, null, 15, 7], active: [9], visited: [3], queued: [20] }),
  c('RootedTreeDiagram', 'tree', 'A rooted tree of any branching factor with node roles.', ['n-ary trees', 'org charts', 'DFS trees'],
    { root: 'nested {id, children: [...]}', parent: 'parent array (-1 for the root) instead of root', roles: "{id: 'focus'|'target'|'new'|'best'}", title: 'string' }, [],
    { parent: [-1, 0, 0, 1, 1], roles: { 1: 'focus' } }),
  c('RecursiveCallTree', 'tree', 'Recursion / backtracking call tree: each call with its arguments, status, choice, return value and pruning.', ['backtracking', 'memoised recursion', 'divide and conquer'],
    { nodes: "[{id, parentId, title, subtitle?, status: 'active'|'waiting'|'returned', returnValue?, choice?, pruneReason?, decision?}]", activeNodeId: 'id' }, ['nodes'],
    { nodes: [{ id: 'a', parentId: null, title: 'fib(3)', status: 'waiting' }, { id: 'b', parentId: 'a', title: 'fib(2)', status: 'returned', returnValue: 1 }, { id: 'c', parentId: 'a', title: 'fib(1)', status: 'active' }], activeNodeId: 'c' }),
  c('TreeWalkView', 'tree', 'Where a traversal is: the call stack, explicit stack or queue, the visit order and the decision at this node.', ['inorder/preorder/postorder', 'iterative DFS'],
    { kind: "'recursion' | 'stack' | 'queue'", stack: '[label or {label, note}] bottom first', order: '[value] visited so far', decision: 'string', orderLabel: 'string' }, [],
    { kind: 'stack', stack: ['1', '2'], order: [4], decision: 'Go left from 2.' }),
  c('SegtreeView', 'tree', 'Segment tree with stored values and lazy tags; give values plus a query or update to see which nodes are visited, covered or skipped.', ['range sum/min/max query', 'lazy propagation'],
    { values: 'leaf values (up to 32)', mode: "'sum-add' | 'max-add' | 'max-assign' | 'cover-assign'", query: '[l, r]', update: '[l, r, tag]', title: 'string', note: 'string' }, [],
    { values: [1, 3, 5, 7, 9, 11], mode: 'sum-add', query: [1, 3] }),
  c('FenwickView', 'tree', 'Fenwick (binary indexed) tree cells and the bit jumps of each update and query.', ['Fenwick tree', 'inversion count', 'range sum'],
    { tree: 'cells 1..n (list index 0 is cell 1)', ops: "[{type:'update', index, value} | {type:'query', index}]", mode: "'sum' | 'max'", title: 'string' }, [],
    { tree: [1, 3, 3, 10, 5, 11], ops: [{ type: 'query', index: 5 }] }),
  c('TrieView', 'tree', 'The walk of one word through a trie: each character created, reused or missing.', ['trie insert/search', 'word dictionary'],
    { word: 'string', words: 'words already in the trie (the walk is derived)', mode: "'insert' | 'search'", title: 'string' }, ['word'],
    { words: ['app', 'apple'], word: 'apt', mode: 'insert' }),
  c('TrieStateDiagram', 'tree', 'The whole trie as a tree: node prefixes, word ends and pass counts, with the active node.', ['trie', 'prefix counts', 'word search II'],
    { words: '[string] stored in the trie', active: 'prefix of the active node, e.g. "te"' }, [],
    { words: ['to', 'tea', 'ten', 'in'], active: 'te' }),

  // Linked lists
  c('LinkedListLane', 'list', 'Singly linked list in a row with named pointers, node roles and an optional cycle.', ['fast/slow pointers', 'reversal', 'remove nth'],
    { values: 'array', head: 'nested {val, next} (a ListNode) instead of values', pointers: '{name: index} or [{label, index}]', roles: "{index: 'visited'|'removed'|'match'|'active'}", cycleTo: 'index the tail links back to', title: 'string', note: 'string' }, [],
    { values: [1, 2, 3, 4], pointers: { slow: 1, fast: 3 }, roles: { 0: 'visited' } }),
  c('LinkedListGraph', 'list', 'Linked list with pointer labels, highlighted nodes and a cycle start.', ['cycle detection', 'merge lists'],
    { values: 'array', head: 'nested {val, next}', pointers: '{name: index}', highlighted: '[index]', cycleStart: 'index', label: 'string' }, [],
    { values: [3, 2, 0, -4], pointers: { slow: 1, fast: 3 }, cycleStart: 1 }),
  c('ListPointerView', 'list', 'Pointer rewiring: nodes, next (and prev) links, detached nodes and the links just rewritten.', ['reverse linked list', 'reorder list', 'LRU cache'],
    { values: 'array', nodes: '[{id, val, nextId, prevId?}] for arbitrary wiring', pointers: '{name: index or node id}', detached: '[index]', doubly: 'boolean', title: 'string' }, [],
    { nodes: [{ id: 'a', val: 1, nextId: null }, { id: 'b', val: 2, nextId: 'a' }, { id: 'c', val: 3, nextId: null }], pointers: { prev: 'b', curr: 'c' } }),

  // Geometry
  c('IntervalView', 'geometry', 'Intervals as bars on a number line, overlaps in lanes, with a sweep marker and roles.', ['merge intervals', 'meeting rooms', 'sweep line'],
    { intervals: '[[start, end]] or [{start, end, role?, group?, label?}]', roles: '{index: current|merged|kept|rejected|active|pending|done}', marker: 'number', markerLabel: 'string', closed: 'boolean', title: 'string', note: 'string' }, ['intervals'],
    { intervals: [[1, 3], [2, 6], [8, 10]], roles: { 0: 'merged', 1: 'current' }, marker: 2 }),
  c('CoordinatePlane', 'geometry', 'Points, rectangles and a viewing wedge on a plane.', ['geometry', 'k closest points', 'rectangle overlap'],
    { points: '[[x, y]] or [{x, y, label?, role?}]', rects: '[{x1, y1, x2, y2, role?}]', wedge: '{cx, cy, startDeg, widthDeg}', title: 'string' }, [],
    { points: [[1, 3], [-2, 2], [2, -1]], rects: [{ x1: 0, y1: 0, x2: 2, y2: 2 }] }),
])

export const VIEW_NAMES = Object.freeze(VIEW_CATALOG.map(entry => entry.name))
const BY_NAME = new Map(VIEW_CATALOG.map(entry => [entry.name.toLowerCase(), entry]))

/** Catalogue entry for a component name, ignoring case; null when unknown. */
export function viewEntry(name) {
  return BY_NAME.get(String(name ?? '').trim().toLowerCase()) ?? null
}

/** Closest known names, for "did you mean" messages. */
export function suggestViewNames(name, limit = 3) {
  const wanted = String(name ?? '').toLowerCase().replace(/view|diagram|[^a-z]/g, '')
  if (!wanted) return []
  return VIEW_CATALOG
    .map(entry => {
      const plain = entry.name.toLowerCase().replace(/view|diagram/g, '')
      const score = plain.includes(wanted) || wanted.includes(plain) ? 0 : distance(plain, wanted)
      return [score, entry.name]
    })
    .sort((a, b) => a[0] - b[0])
    .slice(0, limit)
    .filter(([score]) => score <= Math.max(3, wanted.length / 2))
    .map(([, name]) => name)
}

function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0]
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const saved = row[j]
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1))
      previous = saved
    }
  }
  return row[b.length]
}

/**
 * Compact text of the catalogue for AI prompts. `detail: 'full'` lists every prop; 'names' only the
 * name and summary. Python and JS calling conventions are explained once at the top.
 */
export function viewCatalogPrompt({ detail = 'full', language = 'both' } = {}) {
  const lines = ['Shared visual components (component_v3). Draw any of them from playground code:']
  if (language !== 'javascript') lines.push('- Python: viz_view("HeapView", "title", items=heap, order="min") — call it again with the same title to update; it is available without import. Pass plain data (lists, dicts, numbers, strings, TreeNode/ListNode objects).')
  if (language !== 'python') lines.push('- JavaScript: const v = viz.view("HeapView", "title", {items: heap}); v.set({...}) replaces the props, v.update({...}) merges them.')
  lines.push('- Every call is a playback frame. Pass only data, never functions. Unknown props are ignored; missing required props are reported.')
  let group = ''
  for (const entry of VIEW_CATALOG) {
    if (entry.group !== group) { group = entry.group; lines.push('', `## ${VIEW_GROUPS[group]}`) }
    if (detail === 'names') { lines.push(`- ${entry.name}: ${entry.summary}`); continue }
    const props = Object.entries(entry.props).map(([key, type]) => `${key}${entry.required.includes(key) ? '*' : ''}: ${type}`).join('; ')
    lines.push(`- ${entry.name}: ${entry.summary} Use for ${entry.use.join(', ')}.`, `  props: ${props}`, `  example: ${JSON.stringify(entry.example)}`)
  }
  if (detail !== 'names') lines.push('', '* = required.')
  return lines.join('\n')
}
