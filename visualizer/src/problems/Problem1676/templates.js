// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template finds the lowest node that has at least one target in each of its subtrees, or is itself a target.

const SIMILAR = [
  { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'variation_of', pattern: 'lowest node that covers the targets' },
  { number: 1644, title: 'Lowest Common Ancestor of a Binary Tree II', relation: 'similar_to', pattern: 'a missing target returns no answer' },
];

const CODE = `def lowest_common_ancestor(root, nodes):
    targets = set(id(n) for n in nodes)

    def walk(node):
        if node is None:
            return None, 0
        left, left_hits = walk(node.left)
        if left is not None:
            return left, left_hits
        right, right_hits = walk(node.right)
        if right is not None:
            return right, right_hits
        hits = left_hits + right_hits + (1 if id(node) in targets else 0)
        return (node if hits == len(targets) else None), hits

    found, _ = walk(root)
    return found
`;

export const template = {
  category: 'Trees',
  pattern: 'Subtree cover count',
  templateName: 'subtree-cover-lca',
  title: 'Lowest common ancestor of several nodes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Parent pointers', text: 'Climb from each node to the root and intersect the paths when parents are stored.' },
    { name: 'Missing targets', text: 'Return the null value when some target is not in the tree.' },
    { name: 'Target set', text: 'Compare by reference or by value according to the statement.' },
  ],
  patterns: [
    { name: 'Count hits per subtree', text: 'A node is the answer when its subtree holds every target.' },
    { name: 'Return early', text: 'Once a subtree already covers everything, the answer is inside it.' },
    { name: 'Post-order', text: 'Children report before the parent decides.' },
  ],
};
