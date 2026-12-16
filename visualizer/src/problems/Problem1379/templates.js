// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Walk two trees together.
import { python } from './algorithm';

const SIMILAR = [
  { number: 100, title: "Same Tree", relation: "similar_to", pattern: "walk two trees in step" },
  { number: 101, title: "Symmetric Tree", relation: "similar_to", pattern: "compare mirrored positions" },
  { number: 572, title: "Subtree of Another Tree", relation: "similar_to", pattern: "compare two structures" },
];

export const template = {
  category: "Parallel Traversal",
  pattern: "Walk two trees together",
  templateName: "walk-two-trees-together",
  title: "Find a Corresponding Node of a Binary Tree in a Clone of That Tree",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Traversal order", text: "Use BFS or DFS; the paired walk is the same." },
    { name: "Repeated values", text: "Keep the original node, not the value, as the target." },
  ],
  patterns: [
    { name: "Same path", text: "Equal steps keep the two trees aligned." },
    { name: "Node identity", text: "Compare nodes, not values." },
  ],
};
