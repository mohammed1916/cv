// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: in-order neighbours.
import { python } from './algorithm'

const SIMILAR = [
  { number: 530, title: "Minimum Absolute Difference in BST", relation: 'similar_to', pattern: "same in-order neighbours idea" },
  { number: 98, title: "Validate Binary Search Tree", relation: 'similar_to', pattern: "same in-order neighbours idea" },
];

export const template = {
  category: "Tree",
  pattern: "In-order neighbours",
  templateName: "inorder-adjacent-diff",
  title: "Minimum Distance Between BST Nodes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Same pattern", text: "Several BST questions reduce to comparing consecutive in-order values." },
    { name: "Iterative", text: "Use a stack instead of recursion." },
  ],
  patterns: [
    { name: "In-order sorted", text: "A BST in order is sorted." },
    { name: "Track previous", text: "Keep the last visited value." },
  ],
};
