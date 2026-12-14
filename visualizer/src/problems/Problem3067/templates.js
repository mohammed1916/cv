// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "DFS per root",
  templateName: "count-pairs-of-connectable-servers-in-a-weighted-tree-network",
  title: "Count Pairs of Connectable Servers in a Weighted Tree Network",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "DFS per root", text: "For each server as root, count the paths to each subtree whose weight is divisible by the signal." },
  ],
};
