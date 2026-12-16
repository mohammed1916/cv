// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template runs a level-order traversal and alternates the direction of each level's sum.

const SIMILAR = [
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'breadth-first walk that processes one level at a time' },
];

const CODE = `from collections import deque

def zigzag_level_sum(root):
    if root is None:
        return 0
    queue = deque([root])
    total = 0
    level = 0
    while queue:
        size = len(queue)
        level_sum = 0
        for _ in range(size):
            node = queue.popleft()
            level_sum += node.val
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        total += level_sum if level % 2 == 0 else -level_sum
        level += 1
    return total
`;

export const template = {
  category: 'Tree Traversal',
  pattern: 'Level by level with sign',
  templateName: 'level-sum-sign',
  title: 'Zigzag level sum of binary tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Sign rule', text: 'Change the sign of each level to the rule in the statement.' },
    { name: 'Aggregate', text: 'Replace the sum with the level value the statement asks for.' },
  ],
  patterns: [
    { name: 'Level batches', text: 'Processing the queue in batches keeps each level separate.' },
    { name: 'Alternate sign', text: 'The level parity decides the sign of its sum.' },
  ],
};
