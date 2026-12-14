// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Bob's timing, then Alice's search",
  templateName: "most-profitable-path-in-a-tree",
  title: "Most Profitable Path in a Tree",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "Bob's timing, then Alice's search", text: "Record when Bob reaches each node, then search Alice's paths and pay or receive gates by who arrives first." },
  ],
};
