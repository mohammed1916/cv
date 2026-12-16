// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 105, title: "Construct Binary Tree from Preorder and Inorder Traversal", relation: 'similar_to', pattern: "same recursion on two traversals" },
  { number: 106, title: "Construct Binary Tree from Inorder and Postorder Traversal", relation: 'similar_to', pattern: "split by a root position" },
  { number: 1008, title: "Construct Binary Search Tree from Preorder Traversal", relation: 'similar_to', pattern: "build from a preorder list" },
];

export const template = {
  category: "Tree",
  pattern: "Rebuild from traversals",
  templateName: "construct-binary-tree-from-preorder-and-postorder-traversal",
  title: "Construct Binary Tree from Preorder and Postorder Traversal",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Index map", text: "Map each value to its postorder position." },
    { name: "Ambiguity", text: "Single-child cases can give several trees; one is accepted." },
  ],
  patterns: [
    { name: "Root then split", text: "The next preorder value is the left child root." },
    { name: "Size from postorder", text: "Its postorder position gives the left subtree size." },
  ],
};
