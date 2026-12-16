// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree DFS",
  pattern: "Post-order sums with a count map",
  templateName: "post-order-sums-with-a-count-map",
  title: "Most Frequent Subtree Sum",
  similarProblems: [
    { number: 563, title: "Binary Tree Tilt", relation: 'similar_to', pattern: "post-order sums with a count map" },
    { number: 437, title: "Path Sum III", relation: 'similar_to', pattern: "post-order sums with a count map" },
  ],
  code: python,
  commonChanges: [
    { name: "Statistic", text: "Count a different subtree property instead of the sum." },
    { name: "Tie output", text: "Return all values tied at the max count." },
  ],
  patterns: [
    { name: "Post-order", text: "Children sums come first, then add the node value." },
    { name: "Count map", text: "Increase a counter for each subtree sum seen." },
  ],
};
