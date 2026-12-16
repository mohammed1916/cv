// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Preorder with swaps",
  templateName: "problem971-preorder-with-swaps",
  title: "Flip Binary Tree To Match Preorder Traversal",
  similarProblems: [
    { number: 951, title: "Flip Equivalent Binary Trees", relation: 'similar_to', pattern: "allow child swaps" },
    { number: 144, title: "Binary Tree Preorder Traversal", relation: 'similar_to', pattern: "preorder order" },
    { number: 100, title: "Same Tree", relation: 'similar_to', pattern: "node-by-node compare" },
  ],
  code: python,
  commonChanges: [
    { name: "Flip rule", text: "Flip a node only when the left child is not the next required value." },
    { name: "Fail case", text: "If the node itself does not match, no flip can help." },
  ],
  patterns: [
    { name: "Follow an index", text: "Keep a pointer into the target order and advance it per node." },
    { name: "Collect flips", text: "Record the node value each time a flip is needed." },
  ],
};
