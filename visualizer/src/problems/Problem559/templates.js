// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree DFS",
  pattern: "Max child depth plus one",
  templateName: "max-child-depth-plus-one",
  title: "Maximum Depth of N-ary Tree",
  similarProblems: [
    { number: 104, title: "Maximum Depth of Binary Tree", relation: 'similar_to', pattern: "max child depth plus one" },
    { number: 429, title: "N-ary Tree Level Order Traversal", relation: 'similar_to', pattern: "max child depth plus one" },
    { number: 589, title: "N-ary Tree Preorder Traversal", relation: 'similar_to', pattern: "max child depth plus one" },
  ],
  code: python,
  commonChanges: [
    { name: "BFS version", text: "Count levels with a queue instead." },
    { name: "Minimum", text: "Use the shallowest leaf for minimum depth." },
  ],
  patterns: [
    { name: "Recursion", text: "Depth is one plus the best child depth." },
    { name: "Loop over children", text: "Visit every child, not just two." },
  ],
};
