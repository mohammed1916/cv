// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a top-down walk that carries one value down each path: the best value seen so far on the way from the root.

const SIMILAR = [
  { number: 437, title: 'Path Sum III', relation: 'variation_of', pattern: 'walk down the tree carrying a running value, and count the nodes that satisfy a rule against it' },
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'a depth-first walk that passes one extra value from parent to child' },
  { number: 112, title: 'Path Sum', relation: 'similar_to', pattern: 'carry a remaining target downward and test the condition at the leaves' },
];

const CODE = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def count_good_nodes(root):
    if root is None:
        return 0
    count = 0
    stack = [(root, float('-inf'))]
    while stack:
        node, best = stack.pop()
        if node.val >= best:
            count += 1
        new_best = max(best, node.val)
        if node.left is not None:
            stack.append((node.left, new_best))
        if node.right is not None:
            stack.append((node.right, new_best))
    return count
`;

export const template = {
  category: 'Tree',
  pattern: 'Carry the best value down the path',
  templateName: 'path-best-carry',
  title: 'Count good nodes in binary tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Goodness rule', text: 'Change the test that decides whether a node counts (at least the best, strictly greater, or a sum or range test); the walk itself stays the same.' },
    { name: 'Carried value', text: 'Carry a different quantity down the path, such as the minimum, the running sum, or the remaining target, and update it with the node value before passing it on.' },
    { name: 'Answer shape', text: 'Return a count, a boolean, or the list of qualifying values; only the final result changes, not the downward walk.' },
  ],
  patterns: [
    { name: 'Context flows down', text: 'Each node receives what its ancestors established, so the decision at a node needs no search upward.' },
    { name: 'Update before passing on', text: 'The new carried value includes the current node before it is handed to both children, so each subtree sees the same path information.' },
    { name: 'Explicit stack or recursion', text: 'A stack of pairs (node, carried value) gives the same walk as recursion without depending on the call-stack depth.' },
  ],
};
