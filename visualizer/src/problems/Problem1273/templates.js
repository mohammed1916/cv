// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Post-order subtree sum",
  templateName: "problem1273-main",
  title: "Delete Tree Nodes",
  similarProblems: [
    {
      "number": 124,
      "title": "Binary Tree Maximum Path Sum",
      "relation": "similar_to",
      "pattern": "post-order aggregate"
    },
    {
      "number": 508,
      "title": "Most Frequent Subtree Sum",
      "relation": "similar_to",
      "pattern": "subtree sums"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Prune on a different test", text: "Prune on a different test such as an odd total." },
    { name: "Count nodes", text: "Return the number of nodes alongside the sum." },
  ],
  patterns: [
    { name: "Children first", text: "A subtree total is known only after its children." },
    { name: "Return sum and count", text: "Each call reports both values." },
  ],
};
