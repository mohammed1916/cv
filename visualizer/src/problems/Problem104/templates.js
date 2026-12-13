// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the recursive depth-first method: a missing node has depth 0, and every other node returns one plus the larger depth of its two subtrees.

const SIMILAR = [
  { number: 111, title: 'Minimum Depth of Binary Tree', relation: 'variation_of', pattern: 'the same recursion, but a missing child must not count as a shallow leaf' },
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'each node combines its two child depths, and the best combination is tracked separately' },
  { number: 110, title: 'Balanced Binary Tree', relation: 'similar_to', pattern: 'each node returns its height, and a mismatch between subtree heights is reported upward' },
];

const CODE = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def max_depth(root):
    if root is None:
        return 0
    left = max_depth(root.left)
    right = max_depth(root.right)
    return 1 + max(left, right)
`;

export const template = {
  category: 'Tree',
  pattern: 'Post-order depth recursion',
  templateName: 'tree-height-post-order',
  title: 'Maximum depth of binary tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Missing child rule', text: 'Change what a missing child returns: a minimum-depth problem must skip it, while a maximum-depth problem treats it as depth 0.' },
    { name: 'Combine rule', text: 'Replace the max of the two child results with another combination, such as their sum, a comparison, or a check for equality.' },
    { name: 'Return value', text: 'Return the depth itself, a boolean for a property, or a pair of values when the parent needs both the height and an answer found below.' },
  ],
  patterns: [
    { name: 'Children before parent', text: 'A node cannot know its depth until both subtrees have reported theirs, so the work happens after the recursive calls return.' },
    { name: 'Empty tree is the base case', text: 'A missing node returns 0, so a leaf becomes 1 without a special case.' },
    { name: 'One value per node', text: 'Each call returns one number that summarises its whole subtree, which keeps the walk linear in the number of nodes.' },
  ],
};
