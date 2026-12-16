// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Heights then sort per row.
import { python } from './algorithm';

const SIMILAR = [
  { number: 85, title: "Maximal Rectangle", relation: 'similar_to', pattern: "heights per row" },
  { number: 221, title: "Maximal Square", relation: 'similar_to', pattern: "grid DP" },
];

export const template = {
  category: "Matrix",
  pattern: "Heights then sort per row",
  templateName: 'problem1727-main',
  title: "Largest Submatrix With Rearrangements",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Reorder", text: "Without reordering use a stack." },
    { name: "Shape", text: "Require a square." },
  ],
  patterns: [
    { name: "Column heights", text: "Accumulate ones." },
    { name: "Sort descending", text: "Width equals index + 1." },
  ],
};
