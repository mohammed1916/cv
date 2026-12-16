// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a bottom-up tree DP: every node's cost is the cost of its heavier child branch to match the other.

const SIMILAR = [
  { number: 337, title: 'House Robber III', relation: 'similar_to', pattern: 'bottom-up values carried from children to parent' },
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'combine the two child branches at each node, bottom-up' },
];

const CODE = `def min_increments(n, cost):
    # nodes are numbered 1..n in heap order, so children of i are 2i and 2i+1
    total = 0
    for i in range(n // 2, 0, -1):          # bottom-up over internal nodes
        left, right = 2 * i - 1, 2 * i
        total += abs(cost[left - 1] - cost[right - 1])
        cost[i - 1] += max(cost[left - 1], cost[right - 1])
    return total
`;

export const template = {
  category: 'Tree',
  pattern: 'Bottom-up padding',
  templateName: 'bottom-up-pad-children',
  title: 'Make costs of paths equal in a binary tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tree shape', text: 'Change how children are indexed when the tree is not a complete heap.' },
    { name: 'Increment cost', text: 'Change the cost of an increment, which changes the padding rule.' },
  ],
  patterns: [
    { name: 'Children first', text: 'Settle the children before the parent that depends on them.' },
    { name: 'Pad the gap', text: 'Only the difference between sibling branches needs extra cost.' },
  ],
};
