// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Small graphs authored for teaching. They are not copied from any problem statement.
export const edgeExamples = {
  single: { n: 1, edges: [] },
  noEdges: { n: 3, edges: [] },
  pair: { n: 2, edges: [[1, 0]] },
  path: { n: 3, edges: [[0, 1], [1, 2]] },
  almostClique: { n: 4, edges: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3]] },
  mixed: { n: 8, edges: [[0, 1], [1, 2], [0, 2], [3, 4], [5, 6], [6, 7]] },
}

// Brute-force reference: list each connected component with its vertices and edges, and mark it complete
// when it has k(k-1)/2 edges for k vertices. Used only to explain examples in the scenes.
export function componentsOf({ n, edges }) {
  const adj = Array.from({ length: n }, () => [])
  for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a) }
  const seen = Array(n).fill(false)
  const components = []
  for (let s = 0; s < n; s++) {
    if (seen[s]) continue
    const vertices = []
    const stack = [s]
    seen[s] = true
    while (stack.length) {
      const v = stack.pop()
      vertices.push(v)
      for (const w of adj[v]) if (!seen[w]) { seen[w] = true; stack.push(w) }
    }
    const inside = edges.filter(([a]) => vertices.includes(a)).length
    const k = vertices.length
    components.push({ vertices: vertices.sort((x, y) => x - y), edges: inside, complete: inside === k * (k - 1) / 2 })
  }
  return { components, answer: components.filter(c => c.complete).length }
}

const TEXT = {
  'input-output': 'The input is a number n of vertices and a list of undirected edges between them. The output is how many connected components are complete. A component is complete when every pair of its vertices is joined by an edge.',
  'expected-answer': 'The answer is a single count. It counts only the components in which every pair of vertices has an edge. Components that are missing even one pair do not count.',
  'complete-rule': 'A component with k vertices is complete exactly when it has k times (k minus 1) divided by 2 edges. That is the number of distinct pairs. Any missing pair breaks completeness.',
  'edge-single-vertex': 'A single vertex with no edges forms one component. It has no pairs of different vertices to join, so it counts as complete.',
  'edge-no-edges': 'Several vertices with no edges form several one-vertex components. Each one is complete on its own, so every vertex counts.',
  'edge-one-edge': 'Two vertices joined by one edge form a component with one pair, and that pair is joined. The component is complete.',
  'edge-edge-order': 'An edge is undirected, so listing its endpoints as [1, 0] is the same edge as [0, 1]. The count of edges, not their order, decides completeness.',
  'edge-path': 'Three vertices in a path have only two edges, but a complete component on three vertices needs three. The path is connected but not complete.',
  'edge-missing-clique-edge': 'Four vertices with five edges are missing exactly one pair. Six edges would be needed, so the component is not complete, and one missing edge is enough to fail.',
  'edge-triangle-component': 'Three vertices joined pairwise form a triangle with three edges. That is the full count for three vertices, so this component is complete.',
  'edge-separate-components': 'Components never share edges, so each is judged alone. A complete triangle and an incomplete path can sit in the same graph, and only the triangle counts.',
  'intuition-union': 'Connected components are easiest to track with union-find. Each edge merges two groups, and each group remembers its vertex count and edge count.',
  'intuition-count-edges': 'Edges inside a component can be counted as they arrive. An edge joining two vertices already together adds one edge to that component without changing its size.',
  'intuition-formula': 'For a component of size k, the complete edge count is a fixed formula. Comparing the stored edge count with that formula decides completeness in constant time.',
  'alt-pairwise': 'One alternative is to test every pair of vertices against the edge list. This is correct, but checking each pair against each edge makes the work grow quickly.',
  'alt-dfs': 'Another alternative is to find each component with a search, then count its vertices and edges. This works well, and it needs the same final comparison.',
  'alt-union-find': 'Union-find keeps the counts up to date while edges are read. One pass over the edges and one pass over the roots gives the answer.',
  'chosen-strategy': 'The chosen method merges components with union-find and keeps edge and vertex counts per root. A final pass over the roots applies the k(k-1)/2 comparison.',
  'walkthrough': 'Every frame of the algorithm is shown in order, from setup through each merge, same-component edge, component check, and the returned count.',
}

// Authored why-sentences for each trace phase, followed by the frame's own message.
const WHY = {
  setup: 'Each vertex starts alone, so every component has one vertex and no edges yet.',
  merge: 'When an edge joins two different components, their sizes and edge counts combine.',
  same: 'When an edge joins two vertices already in one component, that component gains one edge.',
  check: 'Each root is compared with the complete-graph edge count for its size.',
  done: 'The number of components that passed the check is the answer.',
}

// Implementation scenes are filtered from the algorithm trace by phase.
const FRAME_PHASES = {
  'setup-parents': ['setup'],
  'merge-edge': ['merge'],
  'same-edge': ['same'],
  'check-component': ['check'],
  'return-count': ['done'],
}

export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${WHY[step.phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `This phase does not occur for the current input, so the step is skipped. ${scene.title} needs a matching edge to run.` }]
  }
  if (scene.id === 'walkthrough') {
    if (!run) return [{ title: scene.title, narration: TEXT.walkthrough }]
    return run.frames.map(step => ({ title: scene.title, narration: `${WHY[step.phase]} ${step.message}`, step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
