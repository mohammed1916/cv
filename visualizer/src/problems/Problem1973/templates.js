// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compute subtree sums bottom-up and compare.
import { python } from './algorithm';

const SIMILAR = [
  { number: 508, title: "Most Frequent Subtree Sum", relation: 'similar_to', pattern: "subtree sums" },
  { number: 563, title: "Binary Tree Tilt", relation: 'similar_to', pattern: "subtree sums compared with values" },
];

export const template = {
  category: "Tree DFS",
  pattern: "Post-order subtree sum",
  templateName: "postorder-subtree-sum",
  title: "Nodes equal to descendant sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Average", text: "Compare against the average of descendants instead." },
    { name: "Return nodes", text: "Collect the matching nodes." },
  ],
  patterns: [
    { name: "Post-order", text: "Children are finished before the parent." },
    { name: "Return the sum", text: "Each call returns its subtree total." },
  ],
};
