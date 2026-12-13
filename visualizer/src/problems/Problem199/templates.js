// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is level-order traversal with a queue: each level is processed as a block, and the last node of each block is kept.

const SIMILAR = [
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'variation_of', pattern: 'the same level-by-level queue, but every value of each level is kept instead of only the last' },
  { number: 116, title: 'Populating Next Right Pointers in Each Node', relation: 'similar_to', pattern: 'walk level by level and link each node to its neighbour on the same level' },
  { number: 637, title: 'Average of Levels in Binary Tree', relation: 'similar_to', pattern: 'process each level as a block and reduce the block to one value' },
];

const CODE = `from collections import deque

def right_side_view(root):
    if root is None:
        return []
    result = []
    queue = deque([root])
    while queue:
        size = len(queue)
        for i in range(size):
            node = queue.popleft()
            if node.left is not None:
                queue.append(node.left)
            if node.right is not None:
                queue.append(node.right)
            if i == size - 1:
                result.append(node.val)
    return result
`;

export const template = {
  category: 'Tree',
  pattern: 'Level-order traversal, keep the last node of each level',
  templateName: 'bfs-level-last-node',
  title: 'Binary tree right side view',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Left side view', text: 'Keep the first node of each level (position 0) instead of the last, and the same traversal gives the left view.' },
    { name: 'Level aggregate', text: 'Collect every value of a level, then reduce it (average, maximum, sum) instead of keeping only one node.' },
    { name: 'Depth-first version', text: 'Pass the depth down a recursive walk and record the first value seen at each new depth while visiting the right child first.' },
  ],
  patterns: [
    { name: 'Process a level as a block', text: 'Capturing the queue size before the inner loop separates one level from the next without storing depth on each node.' },
    { name: 'Last position wins', text: 'Within a level, the node at the final index is the one visible from the right, so a single comparison decides what is recorded.' },
    { name: 'Queue holds the next level', text: 'Children are appended as their parents are removed, so the queue always contains the frontier of the traversal.' },
  ],
};
