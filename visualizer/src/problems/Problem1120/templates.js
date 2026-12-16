// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree DFS",
  pattern: "Return sum and count",
  templateName: "problem1120-return-sum-and-count",
  title: "Maximum average subtree",
  similarProblems: [
    { number: 508, title: "Most Frequent Subtree Sum", relation: 'similar_to', pattern: "subtree values via postorder" },
    { number: 563, title: "Binary Tree Tilt", relation: 'similar_to', pattern: "postorder with sums" },
  ],
  code: python,
  commonChanges: [
    { name: "Aggregate", text: "Return a pair of sum and count." },
    { name: "Best", text: "Track the best average in a variable." },
  ],
  patterns: [
    { name: "Postorder", text: "Compute children first." },
    { name: "Pair return", text: "Return sum and node count together." },
  ],
};
