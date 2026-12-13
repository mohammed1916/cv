// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the tree-walk method: try the candidate subtree at every node of the main tree, and compare shapes and values with a recursive same-tree check.

const SIMILAR = [
  { number: 100, title: 'Same Tree', relation: 'variation_of', pattern: 'the same recursive comparison of two trees, without the outer search over every node' },
  { number: 101, title: 'Symmetric Tree', relation: 'similar_to', pattern: 'compare two subtrees position by position, but mirror the left and right children' },
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'a recursive walk that combines answers from the left and right subtrees at each node' },
];

const CODE = `def is_subtree(root, sub_root):
    def same_tree(p, q):
        if not p and not q:
            return True
        if not p or not q or p.val != q.val:
            return False
        return same_tree(p.left, q.left) and same_tree(p.right, q.right)

    if not root:
        return not sub_root
    if same_tree(root, sub_root):
        return True
    return is_subtree(root.left, sub_root) or is_subtree(root.right, sub_root)
`;

export const template = {
  category: 'Trees',
  pattern: 'Try the candidate subtree at every node',
  templateName: 'subtree-match-by-walk',
  title: 'Subtree of another tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Comparison rule', text: 'Change what counts as equal (values only, mirrored children, or a tolerance) and only the same-tree helper changes; the outer walk stays the same.' },
    { name: 'Search scope', text: 'Limit the walk to a depth, a level, or only leaves, and the outer recursion skips the nodes outside that scope.' },
    { name: 'Return value', text: 'Return the matching node, its count, or every match instead of a boolean; the first match can end the walk early or the walk can continue.' },
  ],
  patterns: [
    { name: 'Check every start point', text: 'A match can begin at any node, so the walk tries the candidate at each node once and recurses into both children when it fails.' },
    { name: 'Compare the whole shape', text: 'A node with the right value is not enough; the helper compares both children at every level so the full structure must agree.' },
    { name: 'Treat a missing node as its own case', text: 'Two empty positions match each other, and an empty position never matches a non-empty one, which keeps the comparison exact.' },
  ],
};
