// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree DFS",
  pattern: "Return up and down chain lengths",
  templateName: "return-up-and-down-chain-lengths",
  title: "Binary Tree Longest Consecutive Sequence II",
  similarProblems: [
    { number: 298, title: "Binary Tree Longest Consecutive Sequence", relation: 'similar_to', pattern: "return up and down chain lengths" },
    { number: 124, title: "Binary Tree Maximum Path Sum", relation: 'similar_to', pattern: "return up and down chain lengths" },
    { number: 543, title: "Diameter of Binary Tree", relation: 'similar_to', pattern: "return up and down chain lengths" },
  ],
  code: python,
  commonChanges: [
    { name: "Chain direction", text: "Only track one direction for the simpler version." },
    { name: "Combine at node", text: "Add the up chain of one child and the down chain of the other." },
  ],
  patterns: [
    { name: "Two lengths", text: "Each call returns the longest increasing and decreasing chains." },
    { name: "Global best", text: "Update a global maximum at every node." },
  ],
};
