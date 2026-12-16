// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template finds each node's depth and height, then for each query answers with the best height that is not in the removed subtree.

const SIMILAR = [
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'height from child heights' },
  { number: 1600, title: 'Throne Inheritance', relation: 'similar_to', pattern: 'tree queries over a parent structure' },
];

const CODE = `function treeQueries(root, queries) {
  const depth = new Map()
  const height = new Map()
  const top = new Map()
  const visit = (node, d) => {
    if (!node) return 0
    depth.set(node.val, d)
    const h = 1 + Math.max(visit(node.left, d + 1), visit(node.right, d + 1))
    height.set(node.val, h)
    return h
  }
  visit(root, 0)
  return queries.map(q => topHeightOutside(q, depth, height))
}`;

export const template = {
  category: 'Tree',
  pattern: 'Heights and best outside a subtree',
  templateName: 'tree-height-outside-subtree',
  title: 'Height of binary tree after subtree removal queries',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Removed subtree', text: 'Removing a node removes its whole subtree, so its descendants are gone too.' },
    { name: 'Root query', text: 'Removing the root leaves an empty tree, so the height is zero.' },
    { name: 'Many queries', text: 'Precomputed depth and top heights answer each query without rebuilding the tree.' },
  ],
  patterns: [
    { name: 'Depth and height', text: 'A pass records each node depth and the height of its subtree.' },
    { name: 'Best other branch', text: 'The answer uses the deepest path that avoids the removed subtree.' },
    { name: 'Precompute once', text: 'The tree is scanned once, so each query is answered from stored values.' },
  ],
};
