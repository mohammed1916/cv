// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the post-order tree DP: each node returns the best one-sided chain it can extend upward, and records the best path that bends at it.

const SIMILAR = [
  { number: 543, title: 'Diameter of Binary Tree', relation: 'variation_of', pattern: 'the same post-order return, but the score is edge counts instead of node sums' },
  { number: 687, title: 'Longest Univalue Path', relation: 'similar_to', pattern: 'a child contributes to its parent only when a condition on the values holds' },
  { number: 112, title: 'Path Sum', relation: 'similar_to', pattern: 'a root-to-leaf chain is tested against a target, which uses only the downward half of the path' },
];

const CODE = `def max_path_sum(root):
    best = [float("-inf")]

    def gain(node):
        if node is None:
            return 0
        left_gain = max(0, gain(node.left))
        right_gain = max(0, gain(node.right))
        best[0] = max(best[0], node.val + left_gain + right_gain)
        return node.val + max(left_gain, right_gain)

    gain(root)
    return best[0]
`;

export const template = {
  category: 'Tree',
  pattern: 'Post-order DFS with a global best',
  templateName: 'tree-dp-bend-at-node',
  title: 'Binary tree maximum path sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score per node', text: 'Replace the node value with another per-node weight; the return and the bend update keep the same shape.' },
    { name: 'Path length instead of sum', text: 'Count edges or nodes instead of adding values, and the one-sided return becomes the depth of the deepest chain.' },
    { name: 'Clamp rule', text: 'Change what counts as a useful branch, such as keeping only branches that meet a threshold, by changing the clamp at each child.' },
  ],
  patterns: [
    { name: 'Return one side, record two', text: 'A node returns only the best chain that can continue to its parent, but it records the best path that uses both of its sides.' },
    { name: 'Drop unhelpful branches', text: 'A negative child gain is clamped to zero, so the parent never pays for a branch that lowers the total.' },
    { name: 'Post-order order of work', text: 'Children are finished before the parent decides, so every node sees the gains it needs in a single pass.' },
  ],
};
