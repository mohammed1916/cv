// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template runs a tree DP: each node keeps its two longest downward chains whose letters differ from the node.

const SIMILAR = [
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'each node combines its two best child branches' },
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'combine the two longest child depths at each node' },
];

const CODE = `function longestPath(parent, s) {
  const n = parent.length
  const children = Array.from({ length: n }, () => [])
  for (let i = 1; i < n; i++) children[parent[i]].push(i)
  let best = 1
  const chain = new Array(n).fill(1)
  const order = postOrder(children)
  for (const node of order) {
    let first = 0
    let second = 0
    for (const child of children[node]) {
      if (s[child] === s[node]) continue
      const length = chain[child]
      if (length > first) { second = first; first = length }
      else if (length > second) second = length
    }
    chain[node] = first + 1
    best = Math.max(best, first + second + 1)
  }
  return best
}`;

export const template = {
  category: 'Tree',
  pattern: 'Tree DP with two best branches',
  templateName: 'tree-dp-two-branches',
  title: 'Longest path with different adjacent characters',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Equal-letter rule', text: 'Skip a child whose letter matches the node; the chain through that edge is cut.' },
    { name: 'Path through root', text: 'The answer can bend at any node, so it is the best sum of two branches plus the node.' },
    { name: 'Single node', text: 'A lone node is a path of length one, so the answer starts at 1.' },
  ],
  patterns: [
    { name: 'Post-order', text: 'Children are finished before their parent, so each node reads final child chains.' },
    { name: 'Top two chains', text: 'Keep the two longest valid child chains at each node.' },
    { name: 'Update the global best', text: 'The answer is updated at every node with its two best branches.' },
  ],
};
