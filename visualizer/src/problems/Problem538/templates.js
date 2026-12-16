// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree traversal",
  pattern: "Reverse in-order running sum",
  templateName: "reverse-in-order-running-sum",
  title: "Convert BST to Greater Tree",
  similarProblems: [
    { number: 1038, title: "Binary Search Tree to Greater Sum Tree", relation: 'similar_to', pattern: "reverse in-order running sum" },
    { number: 230, title: "Kth Smallest Element in a BST", relation: 'similar_to', pattern: "reverse in-order running sum" },
  ],
  code: python,
  commonChanges: [
    { name: "Smaller sum", text: "Walk in normal order for a smaller-sum tree." },
    { name: "Traversal", text: "Go right, then node, then left." },
  ],
  patterns: [
    { name: "Reverse in-order", text: "Visiting right first reads values from large to small." },
    { name: "Running total", text: "Add each visited value to a shared sum and write it back." },
  ],
};
