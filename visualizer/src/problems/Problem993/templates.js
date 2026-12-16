// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Depth and parent",
  templateName: "problem993-depth-and-parent",
  title: "Cousins in Binary Tree",
  similarProblems: [
    { number: 102, title: "Binary Tree Level Order Traversal", relation: 'similar_to', pattern: "visit by depth" },
    { number: 236, title: "Lowest Common Ancestor of a Binary Tree", relation: 'similar_to', pattern: "relationship between two nodes" },
  ],
  code: python,
  commonChanges: [
    { name: "Record", text: "Store the depth and the parent of each target value." },
    { name: "Result", text: "Cousins have equal depth and different parents." },
  ],
  patterns: [
    { name: "Level walk", text: "Track the depth while walking the tree." },
    { name: "Compare parents", text: "Same depth with the same parent means siblings, not cousins." },
  ],
};
