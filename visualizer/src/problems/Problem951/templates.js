// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Recursive comparison",
  templateName: "problem951-recursive-comparison",
  title: "Flip Equivalent Binary Trees",
  similarProblems: [
    { number: 100, title: "Same Tree", relation: 'similar_to', pattern: "compare two trees node by node" },
    { number: 101, title: "Symmetric Tree", relation: 'similar_to', pattern: "mirror comparison" },
    { number: 226, title: "Invert Binary Tree", relation: 'similar_to', pattern: "swap children" },
  ],
  code: python,
  commonChanges: [
    { name: "Swap allowed", text: "Try both pairings of the children and accept either." },
    { name: "Strict", text: "Drop the swapped pairing to get a plain same-tree check." },
  ],
  patterns: [
    { name: "Compare roots first", text: "If the values differ, stop at once." },
    { name: "Two pairings", text: "Match left with left and right with right, or left with right and right with left." },
  ],
};
