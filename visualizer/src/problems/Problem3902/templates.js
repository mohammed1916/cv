import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Binary Tree",
  pattern: "Level sums with alternating direction",
  templateName: "level-sum-sign",
  title: "Zigzag level sum of binary tree",
  similarProblems: [
    { number: 103, title: "Binary Tree Zigzag Level Order Traversal", relation: "variation_of", pattern: "levels read in alternating directions" },
    { number: 102, title: "Binary Tree Level Order Traversal", relation: "similar_to", pattern: "collect a level at a time" },
    { number: 637, title: "Average of Levels in Binary Tree", relation: "similar_to", pattern: "one number per tree level" },
  ],
  code: python,
  commonChanges: [
    { name: "Plain sums", text: "Ignore the direction rule and sum the whole level." },
    { name: "Start with the other direction", text: "Swap which depth uses the left child." },
    { name: "Return the nodes", text: "Return the visited values per level, as the zigzag traversal does." },
  ],
  patterns: [
    { name: "Breadth-first by level", text: "Process one full level at a time and compute its sum." },
    { name: "Stop on a missing child", text: "A node without the child the direction needs ends the sum for that level." },
  ],
};
