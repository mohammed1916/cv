// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 102, title: "Binary Tree Level Order Traversal", relation: "similar_to", pattern: "the same walk without reversal" },
  { number: 107, title: "Binary Tree Level Order Traversal II", relation: "similar_to", pattern: "reverse the order of rows" },
  { number: 199, title: "Binary Tree Right Side View", relation: "similar_to", pattern: "take one value per level" },
];

export const template = {
  category: "Breadth-first search",
  pattern: "Level order with direction flag",
  templateName: "bfs-zigzag",
  title: "Binary Tree Zigzag Level Order Traversal",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Row direction", text: "Flip a boolean each level and reverse or insert at the front." },
    { name: "Row collection", text: "Keep only the first or last value of each level for a side view." },
  ],
  patterns: [
    { name: "Count the level", text: "Read the queue length before processing the level." },
    { name: "Flip on write", text: "Reverse the finished row rather than the queue." },
  ],
};
