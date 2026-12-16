// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Union Find",
  pattern: "Weighted union-find",
  templateName: "check-for-contradictions-in-equations",
  title: "Check for Contradictions in Equations",
  similarProblems: [
    { number: 399, title: "Evaluate Division", relation: "similar_to", pattern: "ratios between variables as weighted edges" },
    { number: 990, title: "Satisfiability of Equality Equations", relation: "similar_to", pattern: "union-find to detect a contradiction" },
    { number: 684, title: "Redundant Connection", relation: "similar_to", pattern: "union-find that flags an edge conflicting with the existing structure" },
  ],
  code: python,
  commonChanges: [
    { name: "Float tolerance", text: "Compare the ratio with a small tolerance instead of exact equality." },
    { name: "Graph search", text: "A DFS over a ratio graph can replace the weighted union-find if queries come after all insertions." },
  ],
  patterns: [
    { name: "Weight to the root", text: "Each variable stores its ratio to its group root, kept up to date by path compression." },
    { name: "Check on repeat", text: "When both variables share a group, the implied ratio must match the new one or there is a contradiction." },
  ],
};
