// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 116, title: "Populating Next Right Pointers in Each Node", relation: "similar_to", pattern: "link nodes with pointer changes" },
  { number: 430, title: "Flatten a Multilevel Doubly Linked List", relation: "similar_to", pattern: "splice a child list into the main list" },
  { number: 144, title: "Binary Tree Preorder Traversal", relation: "similar_to", pattern: "the order the chain follows" },
];

export const template = {
  category: "Tree rewiring",
  pattern: "Rightmost node of the left side",
  templateName: "flatten-rewire",
  title: "Flatten Binary Tree to Linked List",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Order of the chain", text: "Choose preorder, inorder or postorder to set the order of the flattened list." },
    { name: "Extra memory", text: "A stack or reversed postorder pass removes the need to hunt for the rightmost node." },
  ],
  patterns: [
    { name: "Splice", text: "Hang the old right subtree below the end of the left subtree." },
    { name: "Clear the left link", text: "Set left to empty after moving the subtree." },
  ],
};
