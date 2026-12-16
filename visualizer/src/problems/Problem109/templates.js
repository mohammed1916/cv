// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 108, title: "Convert Sorted Array to Binary Search Tree", relation: "similar_to", pattern: "the same idea with random access" },
  { number: 876, title: "Middle of the Linked List", relation: "similar_to", pattern: "finding the middle with two pointers" },
  { number: 1382, title: "Balance a Binary Search Tree", relation: "similar_to", pattern: "rebuild balanced from sorted order" },
];

export const template = {
  category: "Divide and conquer",
  pattern: "Middle node as root",
  templateName: "list-middle-root",
  title: "Convert Sorted List to Binary Search Tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Find the middle", text: "Use slow and fast pointers, or copy the list to an array first." },
    { name: "In-order build", text: "Build while advancing one pointer for linear time." },
  ],
  patterns: [
    { name: "Slow and fast pointers", text: "The slow pointer ends at the middle when the fast one reaches the end." },
    { name: "Cut the list", text: "Detach the left half so each recursion sees a separate list." },
  ],
};
