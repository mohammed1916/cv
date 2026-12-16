// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Carry bounds down",
  templateName: "problem1026-carry-bounds-down",
  title: "Maximum Difference Between Node and Ancestor",
  similarProblems: [
    { number: 98, title: "Validate Binary Search Tree", relation: 'similar_to', pattern: "carry bounds down" },
    { number: 124, title: "Binary Tree Maximum Path Sum", relation: 'similar_to', pattern: "best value over the tree" },
    { number: 1448, title: "Count Good Nodes in Binary Tree", relation: 'similar_to', pattern: "carry an ancestor value" },
  ],
  code: python,
  commonChanges: [
    { name: "Two values", text: "Pass the smallest and largest ancestor values." },
    { name: "Answer", text: "Take the largest gap at any node." },
  ],
  patterns: [
    { name: "Update bounds", text: "Update the min and max with the current value on the way down." },
    { name: "Leaf result", text: "At a leaf, return the gap between the extremes." },
  ],
};
