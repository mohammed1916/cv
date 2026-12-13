// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the recursive divide-by-root method: the next preorder value is the root of the current
// subtree, and its position in the inorder range splits that range into left and right parts.

const SIMILAR = [
  { number: 106, title: 'Construct Binary Tree from Inorder and Postorder Traversal', relation: 'variation_of', pattern: 'the last postorder value is the root, so the right subtree is built first' },
  { number: 654, title: 'Maximum Binary Tree', relation: 'similar_to', pattern: 'split an array at a chosen element and recurse on each side' },
  { number: 889, title: 'Construct Binary Tree from Preorder and Postorder Traversal', relation: 'similar_to', pattern: 'rebuild a tree from two traversals by using a value as the anchor for the split' },
];

const CODE = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build_tree(preorder, inorder):
    position = {value: i for i, value in enumerate(inorder)}
    next_pre = 0

    def build(lo, hi):
        nonlocal next_pre
        if lo > hi:
            return None
        root_val = preorder[next_pre]
        next_pre += 1
        mid = position[root_val]
        root = TreeNode(root_val)
        root.left = build(lo, mid - 1)
        root.right = build(mid + 1, hi)
        return root

    return build(0, len(inorder) - 1)
`;

export const template = {
  category: 'Tree',
  pattern: 'Divide by root position',
  templateName: 'preorder-inorder-split',
  title: 'Construct binary tree from preorder and inorder traversal',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Traversal pair', text: 'Use inorder with postorder by taking the root from the end of postorder and building the right subtree first.' },
    { name: 'Split rule', text: 'Replace the root lookup with a maximum or another chosen element when the tree is defined by an array rule instead of two traversals.' },
    { name: 'Duplicates', text: 'When values repeat, the position map is no longer unique, so store the index choice explicitly or use a different anchor.' },
  ],
  patterns: [
    { name: 'Root comes first', text: 'In preorder, the next unused value is always the root of the subtree being built, so a single moving pointer supplies every root in order.' },
    { name: 'Position gives the split', text: 'The root index in inorder separates the values of the left subtree from the values of the right subtree.' },
    { name: 'Build left before right', text: 'Consuming preorder in order requires the left subtree to be built before the right, matching the order the traversal visits them.' },
  ],
};
