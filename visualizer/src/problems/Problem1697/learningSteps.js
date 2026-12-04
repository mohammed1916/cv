// Pure guided-learning data for Problem 1697. No JSX here: the tests import this file directly.
import { buildTrace, parseInput } from './algorithm.js'

// Six authored edge inputs. Each is a small graph chosen to show one requirement or edge case.
export const EDGE_EXAMPLES = {
  'equal-limit': { label: 'Equal length is not short enough', input: '{"n":3,"edgeList":[[0,1,5],[1,2,5]],"queries":[[0,2,5],[0,2,6]]}', expected: [false, true] },
  undirected: { label: 'Edge works both ways', input: '{"n":3,"edgeList":[[2,0,4]],"queries":[[0,2,5],[2,0,4]]}', expected: [true, false] },
  'query-order': { label: 'Large limits and large distances', input: '{"n":4,"edgeList":[[0,1,2],[2,3,1000]],"queries":[[2,3,1001],[0,1,3],[0,3,1000]]}', expected: [true, true, false] },
  disconnected: { label: 'Two components never join', input: '{"n":4,"edgeList":[[0,1,2],[2,3,2]],"queries":[[0,3,9],[1,0,3]]}', expected: [false, true] },
  'nothing-fits': { label: 'No edge fits; same node', input: '{"n":2,"edgeList":[[0,1,7]],"queries":[[0,1,1],[1,1,1]]}', expected: [false, true] },
  growing: { label: 'Answers flip as the limit grows', input: '{"n":5,"edgeList":[[0,1,1],[1,2,4],[3,4,2],[2,3,6]],"queries":[[0,2,2],[0,2,5],[0,4,7],[0,4,3]]}', expected: [false, true, true, false] },
}

// Each requirement or edge-case scene points at one of the examples above.
export const EDGE_SCENE_EXAMPLE = {
  'edge-equal-limit': 'equal-limit',
  'edge-undirected': 'undirected',
  'edge-query-order': 'query-order',
  'edge-disconnected': 'disconnected',
  'edge-no-edges': 'nothing-fits',
  'edge-same-node': 'nothing-fits',
  'edge-growing-set': 'growing',
  'edge-large-distance': 'query-order',
}

export const EDGE_SCENES = Object.keys(EDGE_SCENE_EXAMPLE)

export const edgeExampleInputs = Object.values(EDGE_EXAMPLES).map(({ label, input }) => ({ label, input }))

const STATIC = {
  'problem-input-output': 'You receive n nodes, an undirected edge list of [u, v, distance] triples, and queries of [p, q, limit] triples. Each query gets one true or false answer, returned in the original query order. The limit acts as a cap: a path counts only when every edge on it is strictly shorter than the cap.',
  'problem-question': 'For each query the question is whether p and q are connected using only edges shorter than the limit. Edges that are too long are simply ignored for that query. Nothing else about the graph matters.',
  'edge-equal-limit': 'The rule is strictly shorter, so an edge whose distance equals the limit cannot be used. In the example, the first query has limit 5 and both edges have length 5, so nothing is joined and the answer is false. The second query has limit 6, which admits both edges, so the answer is true.',
  'edge-undirected': 'Edges work in both directions: an edge written as [2, 0, 4] connects 0 and 2 either way. In the example, the first query asks about 0 and 2 with limit 5, and the edge length 4 qualifies, so it is true. The second query has limit 4, so the same edge is excluded and the answer is false.',
  'edge-query-order': 'The solver handles queries by increasing limit, but the answers must come back in the order the queries were given. In the example, the first query has the largest limit, 1001, so it is handled last, yet its answer true is reported first. The third query has limit 1000, which is not greater than the length-1000 edge, so its answer is false.',
  'edge-disconnected': 'Two nodes can have no path even when every edge is allowed. In the example, the components {0, 1} and {2, 3} never join, so the query (0, 3) is false whatever the limit. The query (1, 0) with limit 3 is true because the edge 0-1 of length 2 fits.',
  'edge-no-edges': 'A limit can block every edge even though the input has edges. In the example the only edge has length 7, and the first query has limit 1, so no edge is added and the two nodes stay separate. That answer is false.',
  'edge-same-node': 'A query whose two nodes are equal is always connected, because a node reaches itself without any edge. In the example, the query (1, 1) with limit 1 returns true even though no edge fits that limit. The check find(p) === find(q) gives this result with no special case.',
  'edge-growing-set': 'As the limit rises, the set of usable edges only grows, so an earlier join is never undone. In the example, the queries have limits 2, 5, 7 and 3 in input order; sorted, they are 2, 3, 5, 7. The answers flip from false to true as the chain 0-1-2-3-4 fills in, and they are still reported in input order.',
  'edge-large-distance': 'Distances are plain numbers compared with the limit, so a length of 1000 needs no special handling. In the example, the length-1000 edge is joined only by the query whose limit is 1001. The query whose limit is exactly 1000 cannot use it.',
  'intuition-sweep': 'Sort the queries by limit and the edges by distance. Walk the queries from the smallest limit to the largest, and before each one add every edge shorter than its limit. Since limits only increase, the edge pointer only moves forward.',
  'intuition-components': 'Union-find keeps a component label, called a root, for each node. Adding an edge merges two roots into one, and checking a query compares two roots. Both operations are close to constant time with path compression.',
  'intuition-answer': 'After the edges below a query\'s limit have been joined, p and q are connected exactly when they share a root. The answer for that query is a single comparison. The answer is stored at the query\'s original index.',
  'alt-search-per-query': 'A direct method runs a search for each query, using only the edges shorter than its limit. It is simple to reason about, but it repeats the same work for every query. With Q queries and E edges the total is O(Q * (N + E)) in the worst case.',
  'alt-spanning-forest': 'Another method builds a minimum spanning forest and, for each query, asks for the largest edge on the tree path between p and q. Once built, each query is fast, but the tree-path machinery is more involved to write and explain.',
  'alt-offline-sweep': 'The offline sweep sorts once and answers everything in one pass with union-find. It needs all queries up front, which is fine because every query is given. Its cost is O((E + Q) log(E + Q)) with near-constant union-find work.',
  'select-offline-sweep': 'The offline sweep is chosen. It is short, sorts once, and reuses one union-find, so each edge is joined at most once across all queries.',
}

const PHASE_OF = { 'impl-start': 'start', 'impl-join': 'join', 'impl-answer': 'answer', 'impl-done': 'done' }

function implementationBeats(scene, run) {
  const phase = PHASE_OF[scene.id]
  const frames = run.frames.filter(f => f.phase === phase)
  if (!frames.length) return [{ title: scene.title, narration: 'No edge qualifies for any query in this input, so this step does nothing.' }]
  return frames.map(frame => {
    if (phase === 'start') return { title: scene.title, narration: `${frame.message} There are ${run.input.n} nodes, and the parent array makes each one its own root. Every component starts with exactly one node.`, step: frame }
    if (phase === 'join') {
      const limit = run.input.queries[frame.query][2]
      return { title: scene.title, narration: `${frame.message} Query ${frame.query + 1} has limit ${limit}, and this edge qualifies because its distance is below that limit. The two roots are merged, so later queries also see this edge. The edge pointer then moves on and never returns.`, step: frame }
    }
    if (phase === 'answer') return { title: scene.title, narration: `${frame.message} The answer compares the roots of p and q after the eligible edges are joined. The result is stored at index ${frame.query}, so the output keeps the query order.`, step: frame }
    return { title: scene.title, narration: `${frame.message} Each answer sits at its original query index. The loop stops once every query has been processed.`, step: frame }
  })
}

// One or more beats for a scene. Implementation scenes emit one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  if (PHASE_OF[scene.id]) return run ? implementationBeats(scene, run) : []
  const text = STATIC[scene.id] ?? scene.title
  return [{ title: scene.title, narration: text }]
}
