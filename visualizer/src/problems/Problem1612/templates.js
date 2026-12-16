// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template walks two trees in order and compares the operators and leaves of each expression.

const SIMILAR = [
  { number: 94, title: 'Binary Tree Inorder Traversal', relation: 'similar_to', pattern: 'in-order walk over a binary tree' },
  { number: 226, title: 'Invert Binary Tree', relation: 'similar_to', pattern: 'recursive walk that visits both children' },
];

const CODE = `def check_equivalence(root1, root2):
    def counts(node, out):
        if node is None:
            return out
        if node.val.isalpha():
            out[node.val] = out.get(node.val, 0) + 1
        counts(node.left, out)
        counts(node.right, out)
        return out
    return counts(root1, {}) == counts(root2, {})
`;

export const template = {
  category: 'Trees',
  pattern: 'Compare trees by a summary',
  templateName: 'tree-summary-compare',
  title: 'Check whether two expression trees are equivalent',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operators', text: 'Operator nodes can be summarised as a count of operations when the operators must match.' },
    { name: 'Canonical form', text: 'Sort children of commutative operators before comparing.' },
    { name: 'Summary', text: 'Replace leaf counts with another invariant, such as a sorted list of leaves.' },
  ],
  patterns: [
    { name: 'Summarise then compare', text: 'Reduce each tree to a comparable summary.' },
    { name: 'Walk both children', text: 'A recursive walk reaches every leaf in one pass.' },
    { name: 'Leaves carry values', text: 'Only leaf values decide the variables, so only leaves are counted.' },
  ],
};
