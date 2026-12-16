// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 104, title: "Maximum Depth of Binary Tree", relation: "general_pattern", pattern: "a recursive walk that combines child results" },
  { number: 110, title: "Balanced Binary Tree", relation: "general_pattern", pattern: "post-order check using child answers" },
];

const CODE = "def evaluate(node):\n    if node.is_leaf:\n        return node.value == 1\n    left = evaluate(node.left)\n    right = evaluate(node.right)\n    return (left or right) if node.value == 2 else (left and right)\n";

export const template = {
  category: "Tree",
  pattern: "Post-order evaluation",
  templateName: "post-order-tree-eval",
  title: "Evaluate Boolean Binary Tree",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Leaf value", text: "A leaf already holds its answer." },
    { name: "Operator", text: "Each inner node applies its operator to its children." },
    { name: "Short circuit", text: "Evaluation may stop once the result is fixed." },
  ],
  patterns: [
    { name: "Post-order", text: "Children are finished before their parent." },
    { name: "Combine results", text: "Each node reduces its children to one boolean." },
    { name: "Recursion depth", text: "The walk depth equals the tree height." },
  ],
};
