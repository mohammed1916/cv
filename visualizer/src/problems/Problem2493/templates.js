// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks each connected component is bipartite with BFS, then sums the best group count per component.

const SIMILAR = [
  { number: 785, title: 'Is Graph Bipartite?', relation: 'similar_to', pattern: 'BFS colouring to test for two groups' },
  { number: 886, title: 'Possible Bipartition', relation: 'similar_to', pattern: 'two-colouring of a graph' },
];

const CODE = `function maxGroups(n, edges) {
  const adj = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a) }
  const seen = Array(n + 1).fill(-1)
  let total = 0
  for (let s = 1; s <= n; s++) {
    if (seen[s] !== -1) continue
    const levels = bfsLevels(adj, s)
    if (levels === null) return -1
    total += levels.best
  }
  return total
}`;

export const template = {
  category: 'Graph',
  pattern: 'BFS layers per component',
  templateName: 'bfs-layers-component',
  title: 'Divide nodes into the maximum number of groups',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Odd cycle', text: 'An odd cycle means the nodes cannot be divided, so the answer is -1.' },
    { name: 'Disconnected graph', text: 'Each component is handled on its own and the results add up.' },
    { name: 'Start choice', text: 'Trying every start in a component and keeping the largest layer count gives the best answer.' },
  ],
  patterns: [
    { name: 'Layers from a source', text: 'BFS distances define the group of each node.' },
    { name: 'Best start per component', text: 'The maximum over starts is the component answer.' },
    { name: 'Conflict stops early', text: 'A same-layer edge proves the graph is not divisible.' },
  ],
};
