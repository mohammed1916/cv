// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the descent method for a binary search tree: order alone tells which subtree holds both targets, so one walk from the root finds the split point.

const SIMILAR = [
  { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'variation_of', pattern: 'the tree has no ordering, so the walk must search both subtrees instead of choosing one side' },
  { number: 98, title: 'Validate Binary Search Tree', relation: 'similar_to', pattern: 'the same BST ordering rule is used to decide which side a value belongs on' },
  { number: 501, title: 'Find Mode in Binary Search Tree', relation: 'similar_to', pattern: 'an in-order traversal of a BST visits values in sorted order, which makes a single pass enough' },
];

const CODE = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def lowest_common_ancestor(root, p, q):
    node = root
    while node:
        if p.val < node.val and q.val < node.val:
            node = node.left
        elif p.val > node.val and q.val > node.val:
            node = node.right
        else:
            return node
    return None
`;

export const template = {
  category: 'Tree',
  pattern: 'Descend by BST order to the split point',
  templateName: 'bst-split-descent',
  title: 'Lowest common ancestor of a binary search tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tree without ordering', text: 'When the tree is not a BST, the order test is unavailable; search both subtrees and report the node where both targets are found.' },
    { name: 'Targets given by value', text: 'If only values are given, search the tree for the nodes first, or descend on the values directly, since the walk needs only the comparison values.' },
    { name: 'Return the path or depth', text: 'Keep the nodes visited on the way down to report the path, or count the steps to report the depth of the split point.' },
  ],
  patterns: [
    { name: 'Order decides the side', text: 'When the tree is ordered, a single comparison with the current node tells which subtree can hold both targets, so one branch is discarded at each step.' },
    { name: 'Stop at the split', text: 'The walk ends at the first node where the targets fall on different sides or one of them equals the node, which is the lowest shared ancestor.' },
    { name: 'Walk, do not recurse', text: 'The descent keeps a single current node, so it uses constant extra memory and runs in time proportional to the tree height.' },
  ],
};
