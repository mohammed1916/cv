// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Record depths and parents, mark the ancestors of p, then climb from q to the first marked node.

const SIMILAR = [
  { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'variation_of', pattern: 'find the lowest common ancestor by walking up' },
  { number: 1123, title: 'Lowest Common Ancestor of Deepest Leaves', relation: 'similar_to', pattern: 'depths decide which ancestor wins' },
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'depth recorded for each node' },
];

const CODE = `depth, parent = record_depths(root)
ancestors = set()
x = p
while x: ancestors.add(x); x = parent[x]     # mark the path from p upward
y = q
while y not in ancestors: y = parent[y]     # first marked node from q is the LCA
return depth[p] + depth[q] - 2 * depth[y]
`;

export const template = {
  category: 'Tree',
  pattern: 'Depth and lowest common ancestor',
  templateName: 'depth-lca-distance',
  title: 'Find Distance in a Binary Tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target nodes', text: 'Use the values given in the input for p and q.' },
    { name: 'Missing values', text: 'Return the distance only when both targets exist.' },
    { name: 'Same node', text: 'When p equals q the distance is zero.' },
  ],
  patterns: [
    { name: 'Depth arithmetic', text: 'Distance equals the two depths minus twice the depth of the LCA.' },
    { name: 'Parent map', text: 'A parent link lets the walk climb without recursion.' },
    { name: 'Marked path', text: 'Walking up from one node and stopping at the first marked node finds the LCA.' },
  ],
};
