import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Greedy cut with one-change search',
  templateName: 'problem3003-main',
  title: 'Maximize the Number of Partitions After Operations',
  similarProblems: [
    { number: 763, title: "Partition Labels", relation: "similar_to", pattern: "greedy partitioning of a string" },
    { number: 904, title: "Fruit Into Baskets", relation: "similar_to", pattern: "window with at most k distinct values" },
  ],
  code: python,
  commonChanges: [
    { name: "Other k", text: "Change the number of distinct letters allowed per partition." },
    { name: "No change", text: "With no allowed change, only the greedy count runs." },
  ],
  patterns: [
    { name: "Greedy cut with one-change search", text: "Scan greedily cutting when a piece would exceed k distinct letters, and try the single change that gives the most cuts." },
    { name: "Greedy partition", text: "Start a new partition when the next letter would be the k+1 distinct one." },
    { name: "Try each change", text: "Try all positions and letters, or use prefix and suffix states to speed it up." },
  ],
};
