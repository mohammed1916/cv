import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Tree",
  pattern: "Path search with a used-value set",
  templateName: "maximum-distinct-path-sum-in-a-binary-tree",
  title: "Maximum Distinct Path Sum in a Binary Tree",
  similarProblems: [
    { number: 124, title: "Binary Tree Maximum Path Sum", relation: "similar_to", pattern: "best path sum in a binary tree" },
    { number: 543, title: "Diameter of Binary Tree", relation: "similar_to", pattern: "longest path between two nodes" },
    { number: 437, title: "Path Sum III", relation: "similar_to", pattern: "enumerate paths from many start nodes" },
  ],
  code: python,
  commonChanges: [
    { name: "Allow repeats", text: "Drop the used-value set and this becomes a plain maximum path sum." },
    { name: "Down paths only", text: "Do not move to the parent, so each path goes down from its start." },
    { name: "Count paths", text: "Count the paths with the maximum sum instead of returning the sum." },
  ],
  patterns: [
    { name: "Search with backtracking", text: "Walk from every start node, add the value, recurse, then remove it again." },
    { name: "Reject repeats", text: "A path stops when its next value is already used." },
  ],
};
