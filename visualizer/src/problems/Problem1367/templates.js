// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Linked List",
  pattern: "Start at every node",
  templateName: "linked-list-in-binary-tree",
  title: "Linked List in Binary Tree",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Start at every node", text: "From each tree node, try to match the list along child links." },
  ],
};
