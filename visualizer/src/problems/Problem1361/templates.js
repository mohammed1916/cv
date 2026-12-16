// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: One root, one parent, all reachable.
import { python } from './algorithm';

const SIMILAR = [
  { number: 261, title: "Graph Valid Tree", relation: "similar_to", pattern: "connected with no extra edge" },
  { number: 684, title: "Redundant Connection", relation: "similar_to", pattern: "detect an edge that breaks a tree" },
  { number: 207, title: "Course Schedule", relation: "similar_to", pattern: "check structure with in-degrees" },
];

export const template = {
  category: "Graph Validation",
  pattern: "One root, one parent, all reachable",
  templateName: "one-root-one-parent-all-reachable",
  title: "Validate Binary Tree Nodes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Arity", text: "Allow more than two children per node." },
    { name: "Edge list", text: "Start from an edge list instead of child arrays." },
  ],
  patterns: [
    { name: "In-degree count", text: "A tree has one node of in-degree zero and the rest one." },
    { name: "Reach all nodes", text: "A traversal from the root must touch all n nodes." },
  ],
};
