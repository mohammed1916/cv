// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree traversal",
  pattern: "In-order run counting",
  templateName: "in-order-run-counting",
  title: "Find Mode in Binary Search Tree",
  similarProblems: [
    { number: 98, title: "Validate Binary Search Tree", relation: 'similar_to', pattern: "in-order run counting" },
    { number: 230, title: "Kth Smallest Element in a BST", relation: 'similar_to', pattern: "in-order run counting" },
    { number: 94, title: "Binary Tree Inorder Traversal", relation: 'similar_to', pattern: "in-order run counting" },
  ],
  code: python,
  commonChanges: [
    { name: "Tie handling", text: "Keep every value that ties the best count in a list." },
    { name: "Extra space", text: "Use a hash map when the tree is not ordered." },
  ],
  patterns: [
    { name: "In-order is sorted", text: "A BST read in order yields sorted values, so equal ones are adjacent." },
    { name: "Reset the best", text: "When a longer run appears, clear the answer list and start it again." },
  ],
};
