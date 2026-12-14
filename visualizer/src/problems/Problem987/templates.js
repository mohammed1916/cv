// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Coordinates then sort",
  templateName: "vertical-order-traversal-of-a-binary-tree",
  title: "Vertical Order Traversal of a Binary Tree",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Coordinates then sort", text: "Record each node's column and depth, then sort by column, depth and value." },
  ],
};
