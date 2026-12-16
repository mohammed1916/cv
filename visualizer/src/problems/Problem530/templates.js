// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree traversal",
  pattern: "In-order adjacent difference",
  templateName: "in-order-adjacent-difference",
  title: "Minimum Absolute Difference in BST",
  similarProblems: [
    { number: 783, title: "Minimum Distance Between BST Nodes", relation: 'similar_to', pattern: "in-order adjacent difference" },
    { number: 98, title: "Validate Binary Search Tree", relation: 'similar_to', pattern: "in-order adjacent difference" },
  ],
  code: python,
  commonChanges: [
    { name: "Compare pairs", text: "Track the previous value as you walk." },
    { name: "Other tree", text: "For a non-search tree, collect and sort the values first." },
  ],
  patterns: [
    { name: "Sorted order", text: "In-order on a search tree gives ascending values." },
    { name: "Keep previous", text: "Hold the last visited value and update the best difference." },
  ],
};
