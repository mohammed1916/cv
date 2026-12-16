// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Two runs per node.
import { python } from './algorithm';

const SIMILAR = [
  { number: 543, title: "Diameter of Binary Tree", relation: "similar_to", pattern: "combine child depths at each node" },
  { number: 124, title: "Binary Tree Maximum Path Sum", relation: "similar_to", pattern: "best path through each node" },
  { number: 687, title: "Longest Univalue Path", relation: "similar_to", pattern: "a path property tracked per node" },
];

export const template = {
  category: "Tree DP",
  pattern: "Two runs per node",
  templateName: "two-runs-per-node",
  title: "Longest ZigZag Path in a Binary Tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Path shape", text: "Allow straight paths instead of zigzags." },
    { name: "Counting", text: "Count nodes rather than edges." },
  ],
  patterns: [
    { name: "Direction state", text: "Each node keeps a value for each next direction." },
    { name: "Post-order", text: "Children are computed before their parent." },
  ],
};
