// LLM eval tasks for component_v3. One main task per catalogue component (a realistic scenario using that
// component), plus edge-case tasks (inputs that must be shown as refused or noted, with the words the reader must see).
import { VIEW_CATALOG } from '../catalog.js'
import { EDGE_CASES } from '../cases.js'

// Scenario and the words that must appear in what is shown. Terms are checked in the rendered text.
const MAIN = {
  IndexedSequence: ['Show the array [2, 7, 11, 15] with index 1 active (the value 7) and the cell 0 labelled "seen".', ['seen', '7']],
  PointerRail: ['Two pointers on the sorted array [1, 2, 4, 7, 11]: left at index 0, right at index 4, titled "Two pointers".', ['two pointers', '11']],
  PointerStateBand: ['Show the pointer band for left = 0, right = 5 after moving right.', ['0', '5', 'move right']],
  CharacterComparison: ['Compare the characters "r" at index 0 and "r" at index 6 of "racecar"-style text; they match.', ['match', 'index']],
  CompareStrip: ['Show the comparison: sum 9 equals target 9, verdict "Found the pair."', ['sum', 'target', 'Found the pair']],
  AnswerRangeBar: ['Binary search on the answer between 1 and 20: range 5 to 12, probe 8 is feasible.', ['Range 5 to 12', 'feasible']],
  FlatIndexBounds: ['Binary search over a flattened 8-cell array: lo 0, hi 7, mid 3, values 1 3 5 7 10 11 16 20.', ['lo', 'mid', 'hi']],
  PrefixChain: ['Prefix products of [3, 0, 2, 5, 4] since the last zero, with query k = 2.', ['Prefix products']],
  SubsequencePath: ['The optimal subsequence of [10, 9, 2, 5, 3, 7, 101, 18] at indices 2, 3, 5, 6 with minGap 1.', ['Optimal subsequence']],
  RecordStateTable: ['A table of tasks with columns task, start, end and rows A 0 3 and B 2 5; row 1 is active.', ['task', 'start', 'end']],
  FrequencyCountTable: ['Count letters of "aab": a=2, b=1, with the key "a" just counted, titled "Letter counts".', ['letter counts', 'a']],
  FrequencyComparison: ['Minimum window: need {a: 1, b: 1}, have {a: 1, b: 0}.', ['Need', 'Have']],
  StackOperationView: ['A monotonic stack holding [1, 3] (bottom first) after popping 5.', ['stack', '5']],
  StackqView: ['A deque holding [5, 3, 1] for a sliding window maximum.', ['deque']],
  HeapView: ['A min-heap of [1, 3, 2, 7, 4] titled "min-heap".', ['min-heap', '1']],
  HeapTreeView: ['A heap laid out by level as [8, 4, 12, 2, 6, null, 14] with index 0 marked as path.', ['8', '14']],
  HashMapView: ['A two-sum seen map: keys 2 and 7 with values 0 and 1, named "seen".', ['seen', '2']],
  MatrixGrid: ['A 2x3 matrix [[1, 2, 3], [4, 5, 6]] with the cell at row 1, column 1 active.', ['matrix', '5']],
  GridBoard: ['An island-count grid [["1","1","0"],["0","1","0"]] with cell (0,0) visited and (1,1) current.', ['island', 'visited']],
  PagedGrid: ['A 3x3 life grid [[0,1,0],[0,0,1],[1,1,1]] with cell (1,2) current.', ['board', 'current']],
  DistanceMatrixView: ['A distance matrix [[0,3,null],[3,0,1],[null,1,0]] with unreachable cells marked, active cell (0,2).', ['∞']],
  RecurrenceGrid: ['An LCS table with values [[0,0,0],[0,1,1],[0,1,2]], current row 2 column 2, source cell (1,1).', ['source', 'current']],
  DPDependencyView: ['Climbing stairs dp over [1,1,2,3,null] computing index 4 from indices 3 and 2.', ['dp', '4']],
  GridRayOverlay: ['A 4x4 N-Queens board with rays from the queen at (0,0) to (3,3) and to (3,0).', ['comparison ray']],
  GraphTraversalView: ['A BFS on the graph with 5 nodes and edges 0-1, 0-2, 1-3, 2-4, current node 1, visited 0,1,2, queue [2,3].', ['BFS', 'queue']],
  WeightedGraphView: ['Dijkstra on 4 nodes with edges 0->1 (4), 0->2 (1), 2->1 (2), 1->3 (5); distances 0,3,1,∞; node 0 and 2 settled.', ['Dijkstra', '3']],
  DisjointSetView: ['Union-find after unions 0-1 and 3-4 over 5 elements: parent [0,0,2,3,3].', ['Union-find', 'parent']],
  StateTransitionDiagram: ['Stock states hold, sold and rest with transitions buy, sell and cooldown; hold is active.', ['hold', 'sell']],
  BinaryTreeView: ['A binary search tree [4, 2, 7, 1, 3] with node 2 current and node 4 visited.', ['current', 'visited']],
  BinaryTreeLane: ['Max depth of the tree [3, 9, 20, null, null, 15, 7], node 20 active with tag "depth 2".', ['depth 2']],
  TreeTraversalView: ['Iterative inorder of [1, 2, 3, 4, 5]: 1 done, 2 current, 3 stacked.', ['current', 'stacked']],
  TreeDiagram: ['Level-order BFS of [3, 9, 20, null, null, 15, 7] with 3 visited and 20 queued.', ['Visited', 'Queued']],
  RootedTreeDiagram: ['A DFS tree where node 0 has children 1 and 2, and node 1 has child 3; node 1 is the focus.', ['Tree']],
  RecursiveCallTree: ['Recursive fib(3): fib(3) waiting, fib(2) returned with 1, fib(1) active.', ['fib(3)', 'fib(1)']],
  TreeWalkView: ['An explicit stack traversal with entries 1 and 2 pending (2 on top), order so far [4], decision "Go left from 2."', ['Go left from 2']],
  SegtreeView: ['A range-sum segment tree over [1, 3, 5, 7, 9, 11] after querying [1, 3].', ['Query', 'Segment tree']],
  FenwickView: ['A Fenwick tree of 6 cells [1, 3, 3, 10, 5, 11] after query(5).', ['covers', 'read']],
  TrieView: ['Insert the word "apt" into a trie already holding "app" and "apple".', ['apt', 'created']],
  TrieStateDiagram: ['A trie holding "to", "tea", "ten", "in" with the prefix "te" active.', ['te']],
  LinkedListLane: ['A linked list 1 -> 2 -> 3 -> 4 with pointer slow at index 1 and fast at index 3.', ['slow', 'fast']],
  LinkedListGraph: ['A cyclic list [3, 2, 0, -4] whose tail points back to index 1, with pointers slow at 1 and fast at 3.', ['slow', 'fast']],
  ListPointerView: ['Reversing a list in progress: nodes 1 -> 2 -> 3 with pointers prev at 1 and curr at 2.', ['prev', 'curr']],
  IntervalView: ['Merge intervals [[1,3],[2,6],[8,10]] with interval 0 merged and interval 1 current.', ['Intervals', 'merged']],
  CoordinatePlane: ['Points (1,3) and (-2,2), and the rectangle from (0,0) to (2,2).', ['(1, 3)']],
}

const byName = new Map(VIEW_CATALOG.map(e => [e.name, e]))

// Every main task. A task passes only when the program runs, the component is called, the data is valid and
// the rendered view shows the expected words.
export const MAIN_TASKS = VIEW_CATALOG.map(entry => {
  const [scenario, terms] = MAIN[entry.name] ?? [`Draw ${entry.name} for a typical example.`, [entry.name]]
  return { id: `main/${entry.name}`, kind: 'main', component: entry.name, scenario, terms, entry }
})

// Edge tasks: the input is given verbatim, and the reader must be told (refused with an error, or noted).
const EDGE_PICK = [
  ['DisjointSetView', 'parents form a cycle'],
  ['HeapView', 'items break the heap order'],
  ['FenwickView', 'update outside the tree'],
  ['SegtreeView', 'query outside the array'],
  ['LinkedListLane', 'pointer past the end'],
  ['IntervalView', 'interval with start after end'],
  ['WeightedGraphView', 'too many nodes to draw'],
  ['RecordStateTable', 'row with the wrong number of cells'],
  ['TrieView', 'empty word'],
  ['GraphTraversalView', 'edge to a missing node'],
  ['PointerRail', 'pointer beyond the array'],
  ['StackqView', 'lane over the drawing limit'],
  ['BinaryTreeView', 'null at the root'],
  ['AnswerRangeBar', 'probe outside the range'],
]
const pyRepr = value => (Array.isArray(value) ? `[${value.map(pyRepr).join(', ')}]` : String(value))
export const EDGE_TASKS = EDGE_PICK.map(([view, label]) => {
  const edge = EDGE_CASES.find(c => c.view === view && c.label === label)
  if (!edge) throw new Error(`no edge case ${view} / ${label}`)
  return { id: `edge/${view}/${label}`, kind: 'edge', component: view, scenario: `Draw ${view} with exactly this data (titled "${label}"): ${JSON.stringify(edge.input)}`, edge, terms: edge.contains, entry: byName.get(view) }
})

// Problem tasks: LeetCode 2097 "Valid Arrangement of Pairs" (site: src/problems/Problem2097). The strategy: Hierholzer's
// algorithm on the directed graph start -> end, then reverse the postorder. The reader should see the stack,
// the graph and the growing trail. Examples are checked against the answer each time.
const PROBLEM_SCENARIO = pairs => `LeetCode 2097, Valid Arrangement of Pairs. Given pairs ${pyRepr(pairs)}, arrange every pair into one trail where each pair's end is the next pair's start. Use Hierholzer's algorithm: follow unused outgoing edges until stuck, write each vertex when you backtrack, then reverse the written order. Call viz_view for the visuals: "GraphTraversalView" with edges (as [u, v] pairs) and directed=True and the current vertex; "StackOperationView" with the vertex stack; "IndexedSequence" with the trail built so far. Call viz_view at each step of the algorithm.`
export const PROBLEM_TASKS = [
  { id: 'problem/2097/example1', pairs: [[5, 1], [4, 5], [11, 9], [9, 4]] },
  { id: 'problem/2097/cycle', pairs: [[1, 2], [2, 1]] },
  { id: 'problem/2097/single', pairs: [[1, 2]] },
].map(({ id, pairs }) => ({ id, kind: 'problem', component: 'problem', scenario: PROBLEM_SCENARIO(pairs), terms: ['stack'], entry: null, pairs }))

export const TASKS = [...MAIN_TASKS, ...EDGE_TASKS, ...PROBLEM_TASKS]
