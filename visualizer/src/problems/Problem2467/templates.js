// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Tree",
  pattern: "Bob's timing, then Alice's search",
  templateName: "most-profitable-path-in-a-tree",
  title: "Most Profitable Path in a Tree",
  similarProblems: [
    { number: 2385, title: "Amount of Time for Binary Tree to Be Infected", relation: "similar_to", pattern: "spread timing over a tree" },
    { number: 1376, title: "Time Needed to Inform All Employees", relation: "similar_to", pattern: "paths from a root with timing" },
  ],
  code: python,
  commonChanges: [
    { name: "Split gate", text: "If Alice and Bob arrive together the gate is shared." },
    { name: "Leaf only", text: "Only leaves end a trip." },
  ],
  patterns: [
    { name: "Bob timing", text: "Record the time Bob reaches each node on the root path." },
    { name: "Alice DFS", text: "Alice DFS sums gates by arrival time." },
  ],
};
