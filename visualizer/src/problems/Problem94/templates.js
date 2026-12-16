// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 144, title: "Binary Tree Preorder Traversal", relation: "similar_to", pattern: "same walk, visit before children" },
  { number: 145, title: "Binary Tree Postorder Traversal", relation: "similar_to", pattern: "same walk, visit after children" },
  { number: 98, title: "Validate Binary Search Tree", relation: "similar_to", pattern: "inorder order of a BST is sorted" },
];

export const template = {
  category: "Tree traversal",
  pattern: "Stack-based inorder",
  templateName: "inorder-stack",
  title: "Binary Tree Inorder Traversal",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Visit time", text: "Move the append before the left walk for preorder, or after the right walk for postorder." },
    { name: "Recursion or stack", text: "A manual stack replaces the call stack with the same order." },
  ],
  patterns: [
    { name: "Left spine push", text: "Push every node on the way left, then pop to visit." },
    { name: "Right turn", text: "After visiting, repeat the walk from the right child." },
  ],
};
