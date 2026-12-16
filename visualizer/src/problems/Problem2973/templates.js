// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Root the tree at node zero, then combine each subtree result into its parent.

const SIMILAR = [
  { number: 337, title: 'House Robber III', relation: 'similar_to', pattern: 'post-order values from children' },
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'combine child results at each node' },
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'best value from each subtree' },
];

const CODE = `def solve(node, parent):
    total = cost[node]
    for child in adj[node]:
        if child != parent:
            total += solve(child, node)
    return total
return solve(0, -1)
`;

export const template = {
  category: 'Tree',
  pattern: 'Post-order sums over a rooted tree',
  templateName: 'tree-postorder-sum',
  title: 'Find Number of Coins on Tree Nodes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Root', text: 'Node zero is the root in the tree view.' },
    { name: 'Costs', text: 'Node values can be negative in the rule.' },
    { name: 'Edge list', text: 'Edges define a rooted tree.' },
  ],
  patterns: [
    { name: 'Post-order', text: 'A node combines its children’s results.' },
    { name: 'Recursive walk', text: 'The same function visits each subtree.' },
    { name: 'Single node', text: 'A leaf gives its own value.' },
  ],
};
