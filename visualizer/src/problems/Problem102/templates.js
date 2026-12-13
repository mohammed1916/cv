// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the queue-based breadth-first method: process one whole level, collect the next level, repeat.

const SIMILAR = [
  { number: 107, title: 'Binary Tree Level Order Traversal II', relation: 'variation_of', pattern: 'the same level sweep, with the finished rows reversed at the end' },
  { number: 103, title: 'Binary Tree Zigzag Level Order Traversal', relation: 'variation_of', pattern: 'the same level sweep, alternating the direction of each row' },
  { number: 199, title: 'Binary Tree Right Side View', relation: 'similar_to', pattern: 'a level sweep that keeps only the last node seen on each level' },
];

const CODE = `from collections import deque

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def level_order(root):
    result = []
    if root is None:
        return result
    queue = deque([root])
    while queue:
        row = []
        for _ in range(len(queue)):
            node = queue.popleft()
            row.append(node.val)
            if node.left is not None:
                queue.append(node.left)
            if node.right is not None:
                queue.append(node.right)
        result.append(row)
    return result
`;

export const template = {
  category: 'Trees',
  pattern: 'Level sweep with a queue',
  templateName: 'bfs-level-queue',
  title: 'Binary tree level order traversal',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Row direction', text: 'Reverse each row before appending it, or alternate the direction by row index, while the queue sweep stays the same.' },
    { name: 'Keep one node per row', text: 'Store only the last value of each row, or the first, to answer questions about what is visible at each depth.' },
    { name: 'Row aggregate', text: 'Replace the row list with a sum, average, or maximum of its values; the level boundary is still the count taken before the inner loop.' },
  ],
  patterns: [
    { name: 'Fix the level size first', text: 'Reading the queue length before the inner loop separates the current level from the children that join while it is processed.' },
    { name: 'Queue gives left-to-right order', text: 'First in, first out keeps nodes in the order they appear across each depth, so each row comes out left to right.' },
    { name: 'Skip absent children', text: 'Only real child nodes enter the queue, so the loop never has to test for empty nodes after dequeuing.' },
  ],
};
