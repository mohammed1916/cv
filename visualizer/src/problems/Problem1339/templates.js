// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Subtree sums, then try each cut.
import { python } from './algorithm';

const SIMILAR = [
  { number: 124, title: "Binary Tree Maximum Path Sum", relation: "similar_to", pattern: "bottom-up values combined at every node" },
  { number: 508, title: "Most Frequent Subtree Sum", relation: "similar_to", pattern: "collect every subtree sum in one traversal" },
  { number: 563, title: "Binary Tree Tilt", relation: "similar_to", pattern: "subtree sums compared with their siblings" },
];

export const template = {
  category: "Tree DP",
  pattern: "Subtree sums, then try each cut",
  templateName: "subtree-sums-then-try-each-cut",
  title: "Maximum Product of Splitted Binary Tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Objective", text: "Maximize a different function of the two sums, such as their difference." },
    { name: "Modulo", text: "Keep the sums exact until the end, then reduce, so the comparison stays correct." },
  ],
  patterns: [
    { name: "One traversal", text: "A post-order pass gives all the subtree sums at once." },
    { name: "Complement trick", text: "The other side of a cut is total minus subtree." },
  ],
};
