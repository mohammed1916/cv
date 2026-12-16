// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Walk the tree bottom-up: each node gathers the values beneath it, counts how many are smaller, and counts the node when that tally reaches k.

const SIMILAR = [
  { number: 530, title: "Minimum Absolute Difference in BST", relation: "general_pattern", pattern: "walk a tree and compare values" },
  { number: 543, title: "Diameter of Binary Tree", relation: "general_pattern", pattern: "a bottom-up value from children" },
  { number: 104, title: "Maximum Depth of Binary Tree", relation: "general_pattern", pattern: "a post-order result per node" },
];

const CODE = `def count_great(root, k):
    count = [0]
    def walk(node):
        if node is None:
            return []
        values = [node.val]
        values += walk(node.left)
        values += walk(node.right)
        smaller = sum(1 for v in values if v < node.val)
        if smaller >= k:
            count[0] += 1
        return values
    walk(root)
    return count[0]
`;

export const template = {
  category: "Tree",
  pattern: "Bottom-up walk with a count per node",
  templateName: "subtree-count-bottom-up",
  title: "Count nodes that are great enough",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Threshold", text: "Change k for another required count." },
    { name: "Compare rule", text: "Use the larger values when the statement compares upward." },
    { name: "Size limit", text: "Stop early when the subtree is already too large." },
  ],
  patterns: [
    { name: "Children first", text: "A node's subtree values are ready before the node is checked." },
    { name: "Tally to threshold", text: "Counting smaller values gives the decision for each node." },
    { name: "Collect values", text: "Each subtree returns its values to its parent." },
  ],
};
