// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the recursive tree walk that changes each node on the way down: swap the children, then recurse into both.

const SIMILAR = [
  { number: 101, title: 'Symmetric Tree', relation: 'variation_of', pattern: 'mirror the tree in your head: compare the left subtree with the right subtree instead of swapping them' },
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'visit every node once recursively, and combine the answers from the two children' },
  { number: 100, title: 'Same Tree', relation: 'similar_to', pattern: 'walk two trees together, matching the children position by position' },
];

const CODE = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def invert_tree(root):
    if root is None:
        return None
    root.left, root.right = root.right, root.left
    invert_tree(root.left)
    invert_tree(root.right)
    return root
`;

export const template = {
  category: 'Trees',
  pattern: 'Recursive tree walk that changes each node',
  templateName: 'recursive-tree-transform',
  title: 'Invert binary tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Change at each node', text: 'Replace the swap with the required change (for example, add a value or relabel a node); the recursion on both children stays the same.' },
    { name: 'Compare two subtrees', text: 'For symmetry or equality checks, recurse into paired nodes from two trees or from the mirrored sides instead of changing one tree.' },
    { name: 'Return a result', text: 'Collect a value from the children (a height, a count, a sum) and combine them at the node instead of returning the node itself.' },
  ],
  patterns: [
    { name: 'Stop at the empty case', text: 'A null node has nothing to change, so the recursion returns at once and every real node is handled exactly once.' },
    { name: 'Change, then recurse', text: 'The node is changed before its children are visited, so the recursion works on the children in their new positions.' },
    { name: 'Each node is visited once', text: 'Every node is processed by one call, so the total work is proportional to the number of nodes.' },
  ],
};
