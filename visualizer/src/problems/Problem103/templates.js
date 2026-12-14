// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "BFS with direction flag",
  templateName: "binary-tree-zigzag-level-order-traversal",
  title: "Binary Tree Zigzag Level Order Traversal",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "BFS with direction flag", text: "Run a level-order traversal and reverse every other level before recording it." },
  ],
};
