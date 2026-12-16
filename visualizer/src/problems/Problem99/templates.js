// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 98, title: "Validate Binary Search Tree", relation: "similar_to", pattern: "inorder order decides validity" },
  { number: 94, title: "Binary Tree Inorder Traversal", relation: "similar_to", pattern: "the walk this approach uses" },
  { number: 530, title: "Minimum Absolute Difference in BST", relation: "similar_to", pattern: "compare neighbours in inorder order" },
];

export const template = {
  category: "Tree traversal",
  pattern: "Inorder with out-of-order detection",
  templateName: "inorder-two-drops",
  title: "Recover Binary Search Tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Constant space", text: "Morris traversal removes the stack while keeping the same comparisons." },
    { name: "More swaps", text: "Collect every descent to handle more than one swap." },
  ],
  patterns: [
    { name: "Compare neighbours", text: "Inorder neighbours must increase, so a drop marks a fault." },
    { name: "First and last", text: "The first drop gives the first node and the last drop gives the second." },
  ],
};
