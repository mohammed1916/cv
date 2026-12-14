// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "BFS over node and visited set",
  templateName: "shortest-path-visiting-all-nodes",
  title: "Shortest Path Visiting All Nodes",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [
    { name: "BFS over node and visited set", text: "Each state is a node plus the set of visited nodes as a bitmask; the first time every node is visited gives the answer." },
  ],
};
