// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Walk the path from the node with value one to the root.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1519, title: "Number of Nodes in the Sub-Tree With the Same Label", relation: 'similar_to', pattern: "subtree values" },
  { number: 543, title: "Diameter of Binary Tree", relation: 'similar_to', pattern: "tree traversal" },
];

export const template = {
  category: "Tree DFS",
  pattern: "Path from value one",
  templateName: "missing-value-path",
  title: "Smallest missing value per subtree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other values", text: "Change the target value." },
    { name: "Return count", text: "Count nodes." },
  ],
  patterns: [
    { name: "Only one path", text: "Only ancestors of one can miss values." },
    { name: "Set per path", text: "Hold the seen values." },
  ],
};
