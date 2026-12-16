// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Bottom-up subtree summaries.
import { python } from './algorithm';

const SIMILAR = [
  { number: 98, title: "Validate Binary Search Tree", relation: "similar_to", pattern: "validity of a search tree" },
  { number: 333, title: "Largest BST Subtree", relation: "similar_to", pattern: "the same summary with size in place of sum" },
  { number: 124, title: "Binary Tree Maximum Path Sum", relation: "similar_to", pattern: "values combined from children" },
];

export const template = {
  category: "Tree DP",
  pattern: "Bottom-up subtree summaries",
  templateName: "bottom-up-subtree-summaries",
  title: "Maximum Sum BST in Binary Tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Measure", text: "Track size or height instead of sum." },
    { name: "Negative values", text: "The best sum can be zero if every sum is negative." },
  ],
  patterns: [
    { name: "Range check", text: "A node fits when left max is below it and right min is above it." },
    { name: "Constant work", text: "Each node does a constant amount of checking." },
  ],
};
