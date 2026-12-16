// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template walks the tree level by level and reads the median of the values on the chosen level.

const SIMILAR = [
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'breadth-first walk that collects each level' },
];

const CODE = `from collections import deque

def median_of_level(root, level):
    queue = deque([(root, 0)])
    values = []
    while queue:
        node, depth = queue.popleft()
        if depth == level:
            values.append(node.val)
        elif depth > level:
            break
        for child in (node.left, node.right):
            if child:
                queue.append((child, depth + 1))
    values.sort()
    n = len(values)
    if n == 0:
        return None
    return values[n // 2] if n % 2 else (values[n // 2 - 1] + values[n // 2]) / 2
`;

export const template = {
  category: 'Tree Traversal',
  pattern: 'Level collection',
  templateName: 'level-median',
  title: 'Median of a binary search tree level',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Level choice', text: 'Change the depth test to the level the statement chooses.' },
    { name: 'Statistic', text: 'Replace the median with the statistic the statement asks for.' },
  ],
  patterns: [
    { name: 'Breadth first', text: 'A queue visits one level at a time.' },
    { name: 'Sort the level', text: 'Sorting the collected values gives the median by index.' },
  ],
};
