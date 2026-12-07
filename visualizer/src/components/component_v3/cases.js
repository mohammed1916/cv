// Edge cases for every component_v3 view. Each case says whether the view must draw (`ok: true`) or be refused
// (`ok: false`), and which words the result must show: the rendered content for drawn views, or the
// error/warning text for refused ones. Checked by test/views.test.mjs; the same list is the edge-case report.
export const EDGE_CASES = [
  // Sequences
  { view: 'IndexedSequence', label: 'empty array', input: { values: [] }, ok: true, contains: ['Array'] },
  { view: 'IndexedSequence', label: 'active index out of range', input: { values: [1, 2], active: 5 }, ok: false, contains: ['active', 'from -1 to 1'] },
  { view: 'IndexedSequence', label: 'roles on some cells only', input: { values: ['a', 'b', 'c'], roles: { 1: 'seen' } }, ok: true, contains: ['seen'] },

  { view: 'PointerRail', label: 'pointer beyond the array', input: { values: [1, 2, 3], pointers: { right: 7 } }, ok: false, contains: ['pointer right', 'from 0 to 2'] },
  { view: 'PointerRail', label: 'window starts after it ends', input: { values: [1, 2, 3], range: [2, 0] }, ok: false, contains: ['starts after it ends'] },
  { view: 'PointerRail', label: 'two pointers on the same cell', input: { values: [4, 5], pointers: { left: 0, right: 0 } }, ok: true, contains: ['left', 'right'] },

  { view: 'PointerStateBand', label: 'empty step', input: { step: {} }, ok: true, contains: [] },
  { view: 'PointerStateBand', label: 'step is not an object', input: { step: 'mid' }, ok: false, contains: ['step must be an object'] },

  { view: 'CharacterComparison', label: 'matching characters', input: { leftIndex: 0, leftChar: 'a', rightIndex: 4, rightChar: 'a' }, ok: true, contains: ['a'] },
  { view: 'CharacterComparison', label: 'a multi-character value', input: { leftChar: 'ab', rightChar: 'a' }, ok: false, contains: ['one character'] },

  { view: 'CompareStrip', label: 'unknown operator', input: { compare: { left: { label: 'x', value: 1 }, right: { label: 'y', value: 2 }, op: '<>' } }, ok: false, contains: ['op must be one of'] },
  { view: 'CompareStrip', label: 'no verdict', input: { compare: { left: { label: 'x', value: 1 }, right: { label: 'y', value: 2 }, op: '<' } }, ok: true, contains: ['x 1 < y 2'] },

  { view: 'AnswerRangeBar', label: 'probe outside the range', input: { min: 1, max: 10, low: 3, high: 12 }, ok: false, contains: ['min ≤ low ≤ high ≤ max'] },
  { view: 'AnswerRangeBar', label: 'converged to one answer', input: { min: 1, max: 10, low: 4, high: 4, probe: 4, verdict: true }, ok: true, contains: ['candidate 4 is feasible'] },
  { view: 'AnswerRangeBar', label: 'verdict without a probe', input: { min: 1, max: 10, low: 4, high: 6, verdict: true }, ok: true, contains: ['Range 4 to 6'], warns: ['shown only together with a probe'] },

  { view: 'FlatIndexBounds', label: 'empty window', input: { length: 8, lo: 4, hi: 3 }, ok: true, contains: ['empty'] },
  { view: 'FlatIndexBounds', label: 'lo past hi by more than one', input: { length: 8, lo: 6, hi: 2 }, ok: false, contains: ['past hi'] },

  { view: 'PrefixChain', label: 'query longer than the values', input: { values: [2, 3], query: { k: 9 } }, ok: false, contains: ['query k'] },
  { view: 'PrefixChain', label: 'zero resets the chain', input: { values: [3, 0, 2] }, ok: true, contains: ['Prefix products'] },

  { view: 'SubsequencePath', label: 'indices out of order', input: { values: [1, 2, 3], indices: [2, 0] }, ok: false, contains: ['indices must increase'] },
  { view: 'SubsequencePath', label: 'gap below minGap is flagged', input: { values: [1, 2, 3, 4], indices: [0, 1, 3], minGap: 2 }, ok: true, contains: ['minGap 2'] },

  { view: 'RecordStateTable', label: 'row with the wrong number of cells', input: { columns: ['a', 'b'], rows: [[1]] }, ok: false, contains: ['1 cells but there are 2 columns'] },
  { view: 'RecordStateTable', label: 'rows as objects', input: { columns: ['task', 'end'], rows: [{ task: 'A', end: 3 }] }, ok: true, contains: ['task', 'A', '3'] },

  { view: 'FrequencyCountTable', label: 'negative count', input: { entries: { a: -1 } }, ok: false, contains: ['whole number of 0 or more'] },
  { view: 'FrequencyCountTable', label: 'nothing counted yet', input: { entries: {} }, ok: true, contains: ['Nothing counted yet'] },

  { view: 'FrequencyComparison', label: 'need not yet covered', input: { left: { a: 2 }, right: { a: 1 } }, ok: true, contains: ['Need', 'Have'] },
  { view: 'FrequencyComparison', label: 'counts given as a list', input: { left: [['a', 1]], right: {} }, ok: false, contains: ['left must be an object'] },

  // Collections
  { view: 'StackOperationView', label: 'empty stack', input: { items: [] }, ok: true, contains: ['empty'] },
  { view: 'StackOperationView', label: 'more items than a stack view shows', input: { items: Array.from({ length: 300 }, (_, i) => i) }, ok: false, contains: ['at most 24'] },

  { view: 'StackqView', label: 'monotonic deque lane', input: { deque: [5, 3, 1] }, ok: true, contains: ['front', 'back'] },
  { view: 'StackqView', label: 'lane kind not recognised', input: { lanes: [{ name: 'x', kind: 'heap', items: [] }] }, ok: false, contains: ['stack, queue or deque'] },
  { view: 'StackqView', label: 'lane over the drawing limit', input: { queue: Array.from({ length: 30 }, (_, i) => i) }, ok: false, contains: ['not drawn'] },

  { view: 'HeapView', label: 'empty heap', input: { items: [] }, ok: true, contains: ['The heap is empty.'] },
  { view: 'HeapView', label: 'items break the heap order', input: { items: [1, 5, 2, 0], order: 'min' }, ok: false, contains: ['not a min-heap'] },
  { view: 'HeapView', label: 'max heap with equal values', input: { items: [7, 7, 7], order: 'max' }, ok: true, contains: ['max-heap'] },

  { view: 'HeapTreeView', label: 'gaps in the level order', input: { values: [8, 4, null, 2] }, ok: true, contains: ['8', '4', '2'] },
  { view: 'HeapTreeView', label: 'empty list', input: { values: [] }, ok: false, contains: ['at least 1'] },

  { view: 'HashMapView', label: 'set of values', input: { maps: [{ name: 'seen', isSet: true, entries: [4, 9] }] }, ok: true, contains: ['seen', '4'] },
  { view: 'HashMapView', label: 'no maps', input: { maps: [] }, ok: false, contains: ['give maps'] },

  // Grids
  { view: 'MatrixGrid', label: 'ragged rows', input: { matrix: [[1, 2], [3]] }, ok: false, contains: ['same length'] },
  { view: 'MatrixGrid', label: 'active cell outside the matrix', input: { matrix: [[1]], activeCell: [2, 0] }, ok: false, contains: ['row'] },

  { view: 'GridBoard', label: 'role outside the grid', input: { grid: [['1', '0']], roles: { '4,4': 'visited' } }, ok: true, contains: ['outside the grid'] },
  { view: 'GridBoard', label: 'empty grid', input: { grid: [] }, ok: false, contains: ['at least 1'] },

  { view: 'PagedGrid', label: 'role outside the grid', input: { grid: [[0, 1]], roles: { '3,3': 'current' } }, ok: true, contains: ['outside the grid'] },
  { view: 'PagedGrid', label: 'zero-width rows', input: { grid: [[]] }, ok: false, contains: ['must not be empty'] },

  { view: 'DistanceMatrixView', label: 'unreachable cells as null', input: { matrix: [[0, null], [null, 0]] }, ok: true, contains: ['∞'] },
  { view: 'DistanceMatrixView', label: 'matrix not a list of rows', input: { matrix: 5 }, ok: false, contains: ['must be a list'] },

  { view: 'RecurrenceGrid', label: 'current cell outside the table', input: { values: [[0, 1]], row: 3, column: 0 }, ok: false, contains: ['row'] },
  { view: 'RecurrenceGrid', label: 'source and current cells marked', input: { values: [[0, 1], [1, 2]], row: 1, column: 1, roles: { '0,0': 'source', '1,1': 'current' } }, ok: true, contains: ['source', 'current'] },

  { view: 'DPDependencyView', label: 'target outside the 1D table', input: { shape: 'linear', values: [1, 1], target: 5 }, ok: false, contains: ['target'] },
  { view: 'DPDependencyView', label: 'base case with no sources', input: { shape: 'linear', values: [1, 1, 2], target: 1, sources: [] }, ok: true, contains: ['base case'] },

  { view: 'GridRayOverlay', label: 'ray leaves the grid', input: { grid: [['.', '.']], rays: [{ from: [0, 0], to: [4, 0] }] }, ok: false, contains: ['to row'] },
  { view: 'GridRayOverlay', label: 'no rays', input: { grid: [['.']], rays: [] }, ok: false, contains: ['at least 1'] },

  // Graphs
  { view: 'GraphTraversalView', label: 'disconnected node never reached', input: { n: 4, edges: [[0, 1]], current: 0, visited: [0] }, ok: true, contains: ['Traversal'] },
  { view: 'GraphTraversalView', label: 'edge to a missing node', input: { n: 3, edges: [[0, 5]] }, ok: false, contains: ['edge end'] },
  { view: 'GraphTraversalView', label: 'grid traversal with walls', input: { grid: [['.', '#'], ['.', '.']], current: 0 }, ok: true, contains: ['0,0'] },

  { view: 'WeightedGraphView', label: 'no edges', input: { labels: ['a', 'b'], edges: [] }, ok: false, contains: ['at least 1'] },
  { view: 'WeightedGraphView', label: 'negative weight is drawn and labelled', input: { labels: ['a', 'b'], edges: [[0, 1, -3]] }, ok: true, contains: ['-3'] },
  { view: 'WeightedGraphView', label: 'too many nodes to draw', input: { labels: 20, edges: [[0, 1, 1]] }, ok: false, contains: ['20 nodes', 'not drawn'] },
  { view: 'WeightedGraphView', label: 'unreachable distance', input: { labels: ['a', 'b'], edges: [[0, 1, 2]], dist: [0, null] }, ok: true, contains: ['∞'] },

  { view: 'DisjointSetView', label: 'parents form a cycle', input: { parent: [1, 0] }, ok: false, contains: ['cycle'] },
  { view: 'DisjointSetView', label: 'singletons', input: { parent: [0, 1, 2] }, ok: true, contains: ['Union-find'] },
  { view: 'DisjointSetView', label: 'parent index out of range', input: { parent: [0, 9] }, ok: false, contains: ['from 0 to 1'] },

  { view: 'StateTransitionDiagram', label: 'edge to an unknown state', input: { nodes: ['a'], edges: [{ from: 'a', to: 'z' }] }, ok: false, contains: ['unknown state z'] },
  { view: 'StateTransitionDiagram', label: 'self loop', input: { nodes: ['a'], edges: [{ from: 'a', to: 'a', label: 'stay' }] }, ok: true, contains: ['stay'] },

  // Trees
  { view: 'BinaryTreeView', label: 'empty tree', input: { values: [] }, ok: true, contains: [] },
  { view: 'BinaryTreeView', label: 'null at the root', input: { values: [null, 1] }, ok: false, contains: ['root'] },
  { view: 'BinaryTreeView', label: 'duplicate values are marked together', input: { values: [1, 1, 1] }, ok: true, contains: ['1'], warns: ['appears more than once'] },

  { view: 'BinaryTreeLane', label: 'single node tree', input: { values: [3] }, ok: true, contains: ['3'] },
  { view: 'BinaryTreeLane', label: 'tag on a missing value', input: { values: [1, 2], tags: { 9: 'x' } }, ok: true, contains: ['1'], warns: ['no node has that value'] },

  { view: 'TreeTraversalView', label: 'markers on values', input: { values: [1, 2, 3], markers: { 2: 'current' } }, ok: true, contains: ['1', '2', '3'] },
  { view: 'TreeTraversalView', label: 'nested root without ids', input: { root: { val: 5, left: { val: 4, left: null, right: null }, right: null } }, ok: true, contains: ['5', '4'] },

  { view: 'TreeDiagram', label: 'queued nodes in level order', input: { values: [3, 9, 20, null, null, 15, 7], queued: [20], visited: [3] }, ok: true, contains: ['Visited', 'Queued'] },
  { view: 'TreeDiagram', label: 'no tree yet', input: { values: [] }, ok: true, contains: ['Empty tree'] },

  { view: 'RootedTreeDiagram', label: 'two roots', input: { parent: [-1, -1] }, ok: false, contains: ['exactly one root'] },
  { view: 'RootedTreeDiagram', label: 'a single node', input: { parent: [-1] }, ok: true, contains: ['Tree'] },

  { view: 'RecursiveCallTree', label: 'call with an unknown parent', input: { nodes: [{ id: 'b', parentId: 'zz', title: 'f(1)' }] }, ok: false, contains: ['unknown parent'] },
  { view: 'RecursiveCallTree', label: 'pruned branch', input: { nodes: [{ id: 'a', parentId: null, title: 'f(2)', status: 'returned' }, { id: 'b', parentId: 'a', title: 'f(0)', status: 'returned', pruneReason: 'out of bounds' }], activeNodeId: 'b' }, ok: true, contains: ['f(0)'] },

  { view: 'TreeWalkView', label: 'unknown walk kind', input: { kind: 'bfs', stack: ['1'] }, ok: true, contains: ['Call stack'], warns: ['Unknown walk kind'] },
  { view: 'TreeWalkView', label: 'empty stack', input: { kind: 'stack', stack: [] }, ok: true, contains: ['The stack is empty.'] },

  { view: 'SegtreeView', label: 'query outside the array', input: { values: [1, 2, 3], query: [0, 9] }, ok: false, contains: ['query end'] },
  { view: 'SegtreeView', label: 'unknown combine mode', input: { values: [1, 2], mode: 'xor' }, ok: false, contains: ['mode must be one of'] },
  { view: 'SegtreeView', label: 'lazy update leaves a pending tag', input: { values: [1, 2, 3, 4], update: [0, 2, 5] }, ok: true, contains: ['Update'] },

  { view: 'FenwickView', label: 'update outside the tree', input: { tree: [1, 2, 3], ops: [{ type: 'update', index: 9, value: 1 }] }, ok: true, contains: ['outside the tree'] },
  { view: 'FenwickView', label: 'empty prefix query', input: { tree: [1, 2, 3], ops: [{ type: 'query', index: 0 }] }, ok: true, contains: ['prefix is empty'] },
  { view: 'FenwickView', label: 'unknown op type', input: { tree: [1], ops: [{ type: 'delete', index: 1 }] }, ok: false, contains: ['update or query'] },

  { view: 'TrieView', label: 'empty word', input: { word: '', words: ['a'] }, ok: true, contains: ['no walk to show'], warns: ['no walk to show'] },
  { view: 'TrieView', label: 'search misses partway', input: { word: 'apz', words: ['app'], mode: 'search' }, ok: true, contains: ['no such edge'] },

  { view: 'TrieStateDiagram', label: 'active prefix not in the trie', input: { words: ['to'], active: 'tx' }, ok: false, contains: ['not in the trie'] },
  { view: 'TrieStateDiagram', label: 'no words', input: { words: [] }, ok: false, contains: ['give the words'] },

  // Linked lists
  { view: 'LinkedListLane', label: 'empty list', input: { values: [] }, ok: true, contains: ['empty list'] },
  { view: 'LinkedListLane', label: 'cycle back to node 1', input: { values: [3, 2, 0, -4], cycleTo: 1 }, ok: true, contains: ['tail'] },
  { view: 'LinkedListLane', label: 'pointer past the end', input: { values: [1, 2], pointers: { fast: 5 } }, ok: false, contains: ['pointer fast'] },

  { view: 'LinkedListGraph', label: 'cycle start beyond the list', input: { values: [1], cycleStart: 4 }, ok: false, contains: ['cycleStart'] },
  { view: 'LinkedListGraph', label: 'cycle detected', input: { values: [3, 2, 0, -4], pointers: { slow: 1, fast: 3 }, cycleStart: 1 }, ok: true, contains: ['slow', 'fast'] },

  { view: 'ListPointerView', label: 'unknown next node', input: { nodes: [{ id: 'a', val: 1, nextId: 'q' }] }, ok: false, contains: ['unknown node q'] },
  { view: 'ListPointerView', label: 'reversal in progress', input: { values: [1, 2, 3], pointers: { prev: 0, curr: 1 }, detached: [], rewrites: [] }, ok: true, contains: ['prev', 'curr'] },

  // Geometry
  { view: 'IntervalView', label: 'interval with start after end', input: { intervals: [[5, 2]] }, ok: false, contains: ['start after its end'] },
  { view: 'IntervalView', label: 'touching intervals', input: { intervals: [[1, 3], [3, 6]], closed: false }, ok: true, contains: ['Intervals'] },

  { view: 'CoordinatePlane', label: 'point without coordinates', input: { points: [[1]] }, ok: false, contains: ['numeric x and y'] },
  { view: 'CoordinatePlane', label: 'points and a rectangle', input: { points: [[1, 3]], rects: [{ x1: 0, y1: 0, x2: 2, y2: 2 }] }, ok: true, contains: ['(1, 3)'] },
]

export const edgeCasesFor = name => EDGE_CASES.filter(c => c.view === name)
