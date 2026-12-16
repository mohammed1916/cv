// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 109, title: "Convert Sorted List to Binary Search Tree", relation: "similar_to", pattern: "the same split on a linked list" },
  { number: 1382, title: "Balance a Binary Search Tree", relation: "similar_to", pattern: "rebuild a balanced tree from sorted values" },
  { number: 105, title: "Construct Binary Tree from Preorder and Inorder Traversal", relation: "similar_to", pattern: "split by a chosen root" },
];

export const template = {
  category: "Divide and conquer",
  pattern: "Middle as root",
  templateName: "middle-root-bst",
  title: "Convert Sorted Array to Binary Search Tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Even length", text: "Choose the lower or upper middle; both give a balanced tree." },
    { name: "Different target", text: "Pick a root by another rule to build a different tree type." },
  ],
  patterns: [
    { name: "Halve the range", text: "Pass low and high indices instead of copying slices." },
    { name: "Balanced by construction", text: "Choosing the middle keeps the two heights within one." },
  ],
};
