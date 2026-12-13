// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bottom-up height walk: each node asks its children for heights, and a -1 signal stops the climb as soon as one subtree is unbalanced.

const SIMILAR = [
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'variation_of', pattern: 'the same post-order walk returns a height, without the balance test' },
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'each node combines its child heights, and the best combination is recorded on the way up' },
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'a child result is returned upward while the node also records a value for its own subtree' },
];

const CODE = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def is_balanced(root):
    def height(node):
        if node is None:
            return 0
        left = height(node.left)
        if left == -1:
            return -1
        right = height(node.right)
        if right == -1:
            return -1
        if abs(left - right) > 1:
            return -1
        return 1 + max(left, right)

    return height(root) != -1
`;

export const template = {
  category: 'Tree',
  pattern: 'Bottom-up height with an early failure signal',
  templateName: 'post-order-height-check',
  title: 'Balanced binary tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Balance rule', text: 'Change the allowed difference or the measured quantity; the walk and the failure signal stay the same, and only the comparison line changes.' },
    { name: 'Return value', text: 'Return the height itself, the largest diameter or path sum, or a boolean; the post-order visit order does not change.' },
    { name: 'Failure sentinel', text: 'Use a value that a real height can never take, such as -1, so one number carries both the height and the failure status.' },
  ],
  patterns: [
    { name: 'Children before parent', text: 'A node is judged only after both subtrees have reported, so each subtree is measured exactly once.' },
    { name: 'Stop at first failure', text: 'Once a child reports failure, the parent returns the same signal without visiting its other subtree, which keeps the walk linear.' },
    { name: 'One value, two meanings', text: 'The returned number is either a height or the failure marker, so the check needs no extra storage or second pass.' },
  ],
};
