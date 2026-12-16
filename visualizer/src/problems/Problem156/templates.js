// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 206, title: "Reverse Linked List", relation: "similar_to", pattern: "reverse links one node at a time" },
  { number: 114, title: "Flatten Binary Tree to Linked List", relation: "similar_to", pattern: "rewire child links in place" },
  { number: 226, title: "Invert Binary Tree", relation: "similar_to", pattern: "swap child links" },
];

export const template = {
  category: "Tree rewiring",
  pattern: "Rewire along the left spine",
  templateName: "upside-down-left-spine",
  title: "Binary Tree Upside Down",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Recursive form", text: "Recurse down the left spine and rewire on the way back." },
    { name: "Leaf rule", text: "The old right child must be a leaf for the shape to stay valid." },
  ],
  patterns: [
    { name: "Save before rewiring", text: "Keep the next left child and old right child before changing links." },
    { name: "New root is the leftmost", text: "The leftmost node becomes the new root." },
  ],
};
