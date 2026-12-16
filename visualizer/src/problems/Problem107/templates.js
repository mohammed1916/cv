// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 102, title: "Binary Tree Level Order Traversal", relation: "similar_to", pattern: "the same walk top-down" },
  { number: 103, title: "Binary Tree Zigzag Level Order Traversal", relation: "similar_to", pattern: "change the row direction per level" },
  { number: 199, title: "Binary Tree Right Side View", relation: "similar_to", pattern: "one value per level" },
];

export const template = {
  category: "Breadth-first search",
  pattern: "Level order then reverse",
  templateName: "bfs-bottom-up",
  title: "Binary Tree Level Order Traversal II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Output order", text: "Reverse the result list once at the end, or insert each row at the front." },
    { name: "Per-level result", text: "Keep a sum, maximum or last value instead of the whole row." },
  ],
  patterns: [
    { name: "Queue size per level", text: "Fix the count before the loop so new children wait for the next level." },
    { name: "Reverse at the end", text: "Reversing the rows costs one pass." },
  ],
};
