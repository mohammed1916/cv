// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Compare to the root",
  templateName: "problem965-compare-to-the-root",
  title: "Univalued Binary Tree",
  similarProblems: [
    { number: 100, title: "Same Tree", relation: 'similar_to', pattern: "recursive tree compare" },
    { number: 101, title: "Symmetric Tree", relation: 'similar_to', pattern: "paired recursion" },
    { number: 104, title: "Maximum Depth of Binary Tree", relation: 'similar_to', pattern: "visit every node once" },
  ],
  code: python,
  commonChanges: [
    { name: "Fixed value", text: "Pass the root value down, or pass the parent value for a local check." },
    { name: "Traversal", text: "DFS or BFS both work because every node is visited." },
  ],
  patterns: [
    { name: "Visit every node", text: "Return false at the first node that differs." },
    { name: "Null is fine", text: "An empty child imposes no condition." },
  ],
};
