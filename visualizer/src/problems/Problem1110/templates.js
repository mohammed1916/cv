// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree DFS",
  pattern: "Postorder delete",
  templateName: "problem1110-postorder-delete",
  title: "Delete nodes and return forest",
  similarProblems: [
    { number: 450, title: "Delete Node in a BST", relation: 'similar_to', pattern: "delete and relink" },
    { number: 814, title: "Binary Tree Pruning", relation: 'similar_to', pattern: "prune after the children are processed" },
  ],
  code: python,
  commonChanges: [
    { name: "Roots", text: "A deleted node turns its children into new roots." },
    { name: "Set", text: "Use a set for fast delete checks." },
  ],
  patterns: [
    { name: "Postorder", text: "Handle children first." },
    { name: "Root list", text: "Collect new roots as nodes are deleted." },
  ],
};
