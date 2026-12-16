// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compute downward sums on a tree, then reroot to find the heaviest and lightest path sums through each node.

const SIMILAR = [
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'best path value from each node' },
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'combine child depths at each node' },
  { number: 834, title: 'Sum of Distances in Tree', relation: 'similar_to', pattern: 'rerooting on a tree' },
];

const CODE = `def down(node, parent):                   # heaviest and lightest path sums below node
    hi = lo = price[node]
    for child in adj[node]:
        if child != parent:
            h, l = down(child, node)
            hi, lo = max(hi, h + price[node]), min(lo, l + price[node])
    return hi, lo
# reroot: try every node as the root and keep the largest gap
return max(gap_from_root(r) for r in range(n))
`;

export const template = {
  category: 'Tree',
  pattern: 'Rerooting dynamic programming',
  templateName: 'tree-rerooting',
  title: 'Difference Between Maximum and Minimum Price Sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Root choice', text: 'Each node can be the root; the rule decides which path ends count.' },
    { name: 'Single node', text: 'A single node gives zero difference.' },
    { name: 'Weights', text: 'Node prices add up along a path.' },
  ],
  patterns: [
    { name: 'Rerooting', text: 'Move the root across an edge and update the sums.' },
    { name: 'Two extremes', text: 'Keep the heaviest and lightest sums at each node.' },
    { name: 'Tree shape', text: 'A tree has one path between any two nodes.' },
  ],
};
