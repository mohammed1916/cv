// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree DFS",
  pattern: "Post-order sum and tilt",
  templateName: "post-order-sum-and-tilt",
  title: "Binary Tree Tilt",
  similarProblems: [
    { number: 543, title: "Diameter of Binary Tree", relation: 'similar_to', pattern: "post-order sum and tilt" },
    { number: 508, title: "Most Frequent Subtree Sum", relation: 'similar_to', pattern: "post-order sum and tilt" },
  ],
  code: python,
  commonChanges: [
    { name: "Per node measure", text: "Change the per-node score from tilt to another value." },
    { name: "Return value", text: "Return the sum, accumulate the tilt as a side value." },
  ],
  patterns: [
    { name: "Post-order", text: "Compute the children first." },
    { name: "Accumulator", text: "Keep a running total outside the recursion." },
  ],
};
