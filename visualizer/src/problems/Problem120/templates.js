// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 64, title: "Minimum Path Sum", relation: "similar_to", pattern: "cheapest path through a grid" },
  { number: 931, title: "Minimum Falling Path Sum", relation: "similar_to", pattern: "cheapest path moving down a grid" },
  { number: 62, title: "Unique Paths", relation: "similar_to", pattern: "count paths on a grid" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Bottom-up on a triangle",
  templateName: "triangle-bottom-up",
  title: "Triangle",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction", text: "Work top-down with a row array and take the minimum at the end." },
    { name: "Objective", text: "Use maximum for the biggest path or add a count for path counting." },
  ],
  patterns: [
    { name: "Collapse upward", text: "Each row folds into the row above it, so one array is enough." },
    { name: "Two choices", text: "A cell can only step to the two cells just below it." },
  ],
};
