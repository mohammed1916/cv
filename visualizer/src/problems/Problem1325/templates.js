// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Post-order removal",
  templateName: "problem1325-post-order-removal",
  title: "Delete Leaves With a Given Value",
  similarProblems: [
    { number: 814, title: "Binary Tree Pruning", relation: 'similar_to', pattern: "remove nodes bottom-up" },
    { number: 1110, title: "Delete Nodes And Return Forest", relation: 'similar_to', pattern: "delete while returning the tree" },
    { number: 450, title: "Delete Node in a BST", relation: 'similar_to', pattern: "return the updated subtree" },
  ],
  code: python,
  commonChanges: [
    { name: "Leaf check", text: "A node is removed only if both children are gone and its value is the target." },
    { name: "Return", text: "Return null for a removed node, else the node." },
  ],
  patterns: [
    { name: "Children first", text: "Fix children before judging the parent." },
    { name: "Cascade", text: "A removed leaf can make its parent a leaf." },
  ],
};
