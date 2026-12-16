// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template merges components with union-find, then counts pairs that fall in different components.

const SIMILAR = [
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'union-find to count connected components' },
  { number: 1319, title: 'Number of Operations to Make Network Connected', relation: 'similar_to', pattern: 'count components with union-find' },
];

const CODE = `function countUnreachablePairs(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i)
  const size = Array(n).fill(1)
  const find = x => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]]
    return x
  }
  for (const [a, b] of edges) {
    const ra = find(a)
    const rb = find(b)
    if (ra === rb) continue
    parent[ra] = rb
    size[rb] += size[ra]
  }
  let answer = 0
  let remaining = n
  for (let r = 0; r < n; r++) {
    if (find(r) !== r) continue
    remaining -= size[r]
    answer += size[r] * remaining
  }
  return answer
}`;

export const template = {
  category: 'Graph',
  pattern: 'Union-find component sizes',
  templateName: 'union-find-component-pairs',
  title: 'Count unreachable pairs of nodes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Isolated node', text: 'A node with no edges is its own component of size one.' },
    { name: 'Count pairs', text: 'Each component pairs with all nodes outside it; each pair is counted once.' },
    { name: 'Many nodes', text: 'Only component sizes matter, so the answer does not need the graph beyond the merges.' },
  ],
  patterns: [
    { name: 'Merge components', text: 'Each edge joins two components, which union-find does in near constant time.' },
    { name: 'Remaining count', text: 'Subtracting each component size from the remaining total counts the cross pairs once.' },
    { name: 'Path halving', text: 'find shortens paths as it runs, keeping merges cheap.' },
  ],
};
