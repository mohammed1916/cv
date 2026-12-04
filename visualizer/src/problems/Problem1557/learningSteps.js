import { buildTrace } from './algorithm.js'

// Small authored graphs used by the edge-case scenes. Each one is drawn from its own trace.
export const EDGE_EXAMPLES = {
  isolated: { n: 3, edges: [] },
  single: { n: 1, edges: [] },
  chain: { n: 4, edges: [[3, 2], [2, 1], [1, 0]] },
  sharedTarget: { n: 3, edges: [[0, 2], [1, 2]] },
}

const EDGE_SCENES = {
  'edge-isolated': 'isolated',
  'edge-single': 'single',
  'edge-chain': 'chain',
  'edge-shared-target': 'sharedTarget',
}

const TEXT = {
  'problem-input': 'The input is a directed graph with n vertices numbered 0 to n-1 and a list of arrows. Each arrow runs from one vertex to another, and the graph has no directed cycles. Your job is to choose the starting vertices.',
  'problem-output': 'The answer is the smallest set of starting vertices from which following arrows forward reaches every vertex. A start you pick can reach everything downstream of it. Only vertices that no arrow points to force a choice.',
  'req-output-set': 'The answer is a set, so each vertex appears at most once. This implementation lists the chosen vertices in increasing order, which keeps the output stable. Nothing else is returned.',
  'req-reach-all': 'Every vertex must be reachable from at least one chosen start. A chosen start counts as reached by itself. The check covers all n vertices, including any with no arrows at all.',
  'req-no-self-loop': 'An arrow must join two different vertices, so no vertex is its own predecessor. The parser rejects a self-loop before the algorithm runs. That keeps the cycle rule simple to state.',
  'req-acyclic': 'The graph has no directed cycles, so following arrows backwards must always end somewhere. Without a cycle, walking backwards from any vertex stops at a vertex with no incoming arrow. The parser rejects any input that contains a cycle.',
  'req-order-free': 'The order of the edges in the input does not change the answer. Only whether a vertex is the target of some arrow matters. The trace still walks the edges in input order, but the counts end the same either way.',
  'edge-isolated': 'Take three vertices and no arrows at all. Nothing can reach any vertex except itself, so every vertex must be a start. The answer is all three vertices.',
  'edge-single': 'A single vertex with no arrows is the smallest possible graph. It has no incoming arrow, so it must be chosen. The answer is just that one vertex.',
  'edge-chain': 'In the chain 3 to 2 to 1 to 0, only vertex 3 has no incoming arrow. Starting at 3 reaches every later vertex by following arrows forward. Choosing any other vertex would leave vertex 3 unreached.',
  'edge-shared-target': 'Vertices 0 and 1 both point to vertex 2. Vertex 2 can be reached from either one, but neither 0 nor 1 has an incoming arrow. Both must be chosen, and vertex 2 needs no start of its own.',
  'intuition-arrow': 'An arrow from a to b means b is reached as soon as a is reached. So a vertex with an incoming arrow never needs a start of its own just for itself. It is covered by whichever vertex points to it, once that vertex is covered.',
  'intuition-source': 'A vertex with no incoming arrow has nothing that can reach it except itself. If it is not a start, it is never visited. That makes this kind of vertex the only forced choice.',
  'intuition-backwards': 'In an acyclic graph, walking backwards along incoming arrows from any vertex must eventually stop. The walk cannot loop, so it ends at a vertex with no incoming arrows. Starting there covers the vertex you began from.',
  'alt-brute-force': 'Try every subset of vertices and keep the smallest one that reaches everything. This is correct, but the number of subsets doubles with each vertex. For n = 30 there are over a billion subsets, which is far too many to check.',
  'alt-reverse-walk': 'For each vertex, walk backwards along incoming arrows until you reach a vertex with none, and mark that vertex as a start. This is correct, but separate walks can repeat work that earlier walks already did. It does more work than the counting approach needs.',
  'alt-indegree-count': 'Count the incoming arrows of every vertex in one pass over the edges, then keep the vertices whose count is zero. This takes one pass over the edges and one pass over the vertices. It is the approach the trace follows.',
  'selected-indegree': 'The chosen method counts incoming arrows and keeps exactly the vertices with a zero count. It runs in O(n + m) time and uses O(n) space. Each zero-count vertex is forced, and every other vertex is covered by an arrow.',
}

const PHASE_LEAD = {
  start: 'Every vertex begins with a count of zero incoming arrows.',
  count: 'Each arrow adds one to the count of its target vertex.',
  collect: 'Now the vertices whose count is still zero are gathered.',
  done: 'The gathered vertices are already in increasing order, so the answer is ready.',
}

const sentence = text => text.trim()

// Narration beats for one scene. Implementation scenes take their beats from the trace frames of one phase.
export function getLearningSteps({ scene, run }) {
  const edgeKey = EDGE_SCENES[scene.id]
  if (edgeKey) {
    const edgeRun = buildTrace(EDGE_EXAMPLES[edgeKey])
    return [{ title: scene.title, narration: sentence(TEXT[scene.id]), step: edgeRun.frames.at(-1) }]
  }
  if (PHASE_LEAD[scene.id]) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    if (!frames.length) return [{ title: scene.title, narration: 'There are no arrows to count, so this step does nothing for this input.' }]
    return frames.map(frame => ({ title: scene.title, narration: `${PHASE_LEAD[scene.id]} ${frame.message}`, step: frame }))
  }
  const narration = TEXT[scene.id]
  return narration ? [{ title: scene.title, narration: sentence(narration) }] : [{ title: scene.title, narration: scene.title }]
}
