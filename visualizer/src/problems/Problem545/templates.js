// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree DFS",
  pattern: "Edges plus leaves",
  templateName: "edges-plus-leaves",
  title: "Boundary of Binary Tree",
  similarProblems: [
    { number: 199, title: "Binary Tree Right Side View", relation: 'similar_to', pattern: "edges plus leaves" },
    { number: 102, title: "Binary Tree Level Order Traversal", relation: 'similar_to', pattern: "edges plus leaves" },
  ],
  code: python,
  commonChanges: [
    { name: "Direction", text: "Reverse the right edge to go counter-clockwise." },
    { name: "Single node", text: "A lone root is both edge and leaf, print it once." },
  ],
  patterns: [
    { name: "Left edge", text: "Follow left children, falling back to right, and skip leaves." },
    { name: "Right edge reversed", text: "Collect on the way down and output in reverse." },
  ],
};
