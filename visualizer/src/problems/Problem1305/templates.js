// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "In-order then merge",
  templateName: "problem1305-main",
  title: "All Elements in Two Binary Search Trees",
  similarProblems: [
    {
      "number": 94,
      "title": "Binary Tree Inorder Traversal",
      "relation": "similar_to",
      "pattern": "sorted order from a search tree"
    },
    {
      "number": 88,
      "title": "Merge Sorted Array",
      "relation": "similar_to",
      "pattern": "two pointer merge"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Iterator version", text: "Use two stack iterators and merge lazily." },
    { name: "Many trees", text: "Merge pairwise or with a heap." },
  ],
  patterns: [
    { name: "Sorted traversal", text: "In-order of a search tree is sorted." },
    { name: "Two pointer merge", text: "Take the smaller front each time." },
  ],
};
