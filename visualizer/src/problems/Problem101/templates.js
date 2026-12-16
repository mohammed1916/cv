// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 100, title: "Same Tree", relation: "similar_to", pattern: "compare two trees node by node" },
  { number: 226, title: "Invert Binary Tree", relation: "similar_to", pattern: "swap left and right children" },
  { number: 572, title: "Subtree of Another Tree", relation: "similar_to", pattern: "run a same-tree test at many nodes" },
];

export const template = {
  category: "Tree recursion",
  pattern: "Mirror comparison",
  templateName: "mirror-pair",
  title: "Symmetric Tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Iterative form", text: "Use a queue of node pairs instead of recursion." },
    { name: "Different pairing", text: "Pair left with left to get plain equality instead of a mirror." },
  ],
  patterns: [
    { name: "Two pointers on a tree", text: "Move one pointer left while the other moves right." },
    { name: "Empty equals empty", text: "Both empty is a match, one empty is a mismatch." },
  ],
};
