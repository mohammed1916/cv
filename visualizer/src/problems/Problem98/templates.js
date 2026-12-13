// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bounded depth-first check: pass each node the open interval its ancestors allow, and test the node against it.

const SIMILAR = [
  { number: 530, title: 'Minimum Absolute Difference in BST', relation: 'variation_of', pattern: 'a sorted in-order walk of the same tree exposes the ordering property' },
  { number: 230, title: 'Kth Smallest Element in a BST', relation: 'similar_to', pattern: 'use the BST ordering to walk values in sorted order and stop early' },
  { number: 235, title: 'Lowest Common Ancestor of a Binary Search Tree', relation: 'similar_to', pattern: 'the ordering of values tells the search which side to follow' },
];

const CODE = `def is_valid_bst(root):
    stack = []
    previous = None
    node = root
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        if previous is not None and node.val <= previous:
            return False
        previous = node.val
        node = node.right
    return True
`;

export const template = {
  category: 'Tree',
  pattern: 'Bounded depth-first check',
  templateName: 'bounded-dfs-validation',
  title: 'Validate binary search tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Strictness', text: 'Change the comparison from strict to non-strict when equal values are allowed on one side, and the bounds test changes with it.' },
    { name: 'Return value', text: 'Return the first offending node or its depth instead of a boolean; the walk and the bounds stay the same.' },
    { name: 'Traversal style', text: 'Use an explicit stack for an in-order walk, which checks that values strictly increase, instead of passing bounds through recursion.' },
  ],
  patterns: [
    { name: 'Inherited interval', text: 'Each node receives the open interval set by its ancestors, so a violation far below the root is still caught.' },
    { name: 'Narrow on each step', text: 'Going left replaces the upper bound with the current value, and going right replaces the lower bound, so the interval only shrinks.' },
    { name: 'Stop at first failure', text: 'As soon as one node falls outside its interval, the whole tree is rejected and no further nodes need checking.' },
  ],
};
