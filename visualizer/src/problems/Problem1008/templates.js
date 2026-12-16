// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "BST from preorder with bounds",
  templateName: "problem1008-bst-from-preorder-with-bounds",
  title: "Construct Binary Search Tree from Preorder Traversal",
  similarProblems: [
    { number: 105, title: "Construct Binary Tree from Preorder and Inorder Traversal", relation: 'similar_to', pattern: "build from traversals" },
    { number: 449, title: "Serialize and Deserialize BST", relation: 'similar_to', pattern: "preorder form of a BST" },
    { number: 98, title: "Validate Binary Search Tree", relation: 'similar_to', pattern: "bounds on each node" },
  ],
  code: python,
  commonChanges: [
    { name: "Bound", text: "Pass an upper bound down; a value past it belongs to an ancestor." },
    { name: "Index", text: "Use one shared index into the preorder list." },
  ],
  patterns: [
    { name: "Bounded recursion", text: "Each call builds a node only if the next value is within bounds." },
    { name: "One pass", text: "Every value is read once, so work is linear." },
  ],
};
