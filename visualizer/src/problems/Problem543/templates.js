// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the post-order depth method: each call returns the height of its subtree and records the best bend seen so far.

const SIMILAR = [
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'variation_of', pattern: 'the same post-order call returns a height, but nothing is combined across children' },
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'each node combines its children results into a best path through that node, with values in place of edge counts' },
  { number: 687, title: 'Longest Univalue Path', relation: 'similar_to', pattern: 'the bend is counted only when a child has the same value, so the combine step adds a condition' },
];

const CODE = `class Solution:
    def diameterOfBinaryTree(self, root):
        best = 0
        def depth(node):
            nonlocal best
            if not node:
                return 0
            left = depth(node.left)
            right = depth(node.right)
            best = max(best, left + right)
            return 1 + max(left, right)
        depth(root)
        return best
`;

export const template = {
  category: 'Tree',
  pattern: 'Post-order depth with a global best',
  templateName: 'tree-depth-global-best',
  title: 'Diameter of binary tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Path value', text: 'Replace edge counts with node values or weights; the combine step then adds those values, and the empty-node return changes to the neutral value.' },
    { name: 'Path condition', text: 'Add a condition to the combine step, such as only counting a child whose value matches the node, and return 0 to the parent when the condition fails.' },
    { name: 'Return target', text: 'Return the best value directly when the answer is the best path, or return the depth when the answer is the height; the global best is kept either way.' },
  ],
  patterns: [
    { name: 'Return one thing, record another', text: 'The recursion returns the depth the parent needs, while a shared variable records the best path that bends through the current node.' },
    { name: 'Both children before the decision', text: 'The combine step runs only after both subtrees have returned, because the path through a node needs both depths.' },
    { name: 'Empty means zero', text: 'An empty child returns 0, so a missing side adds no edges and a leaf has a depth of 1 when counted in nodes.' },
  ],
};
