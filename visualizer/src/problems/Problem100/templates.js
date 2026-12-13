// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the paired recursive walk: visit two trees at the same position, compare the local node, then recurse into matching children.

const SIMILAR = [
  { number: 101, title: 'Symmetric Tree', relation: 'variation_of', pattern: 'walk the pairs in mirrored order (left with right) instead of matching positions directly' },
  { number: 572, title: 'Subtree of Another Tree', relation: 'similar_to', pattern: 'run the same-tree comparison at every node of the larger tree until one position matches' },
  { number: 617, title: 'Merge Two Binary Trees', relation: 'similar_to', pattern: 'walk both trees together at each position and combine the values that are present' },
];

const CODE = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def is_same_tree(p, q):
    if p is None and q is None:
        return True
    if p is None or q is None:
        return False
    if p.val != q.val:
        return False
    return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)
`;

export const template = {
  category: 'Trees',
  pattern: 'Paired recursive walk',
  templateName: 'paired-tree-walk',
  title: 'Same tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair rule', text: 'Change which positions are paired (left with right for a mirror check, or a node with each node of another tree) and the recursion keeps the same shape.' },
    { name: 'Comparison', text: 'Replace the value test with another test on the pair, such as a sum, a merge, or a check on a label, and keep the empty-position cases first.' },
    { name: 'Result', text: 'Return a boolean, a count, or a new tree; the base cases decide the answer for empty positions and the combine step decides the rest.' },
  ],
  patterns: [
    { name: 'Handle empty positions first', text: 'Check whether both positions are empty before reading any value, so the recursion never reads a field of a missing node.' },
    { name: 'Same position, same shape', text: 'The two trees are visited at matching positions, so a mismatch in shape or value is found at the first position where they differ.' },
    { name: 'Combine child results', text: 'The answer for a node is built only from the answers of its two children, so each node is handled once.' },
  ],
};
