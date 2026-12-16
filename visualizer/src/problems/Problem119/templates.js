// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 118, title: "Pascal's Triangle", relation: "similar_to", pattern: "build every row" },
  { number: 120, title: "Triangle", relation: "similar_to", pattern: "row by row table with a rolling array" },
  { number: 62, title: "Unique Paths", relation: "similar_to", pattern: "the same additive grid" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "One rolling row",
  templateName: "pascal-rolling-row",
  title: "Pascal's Triangle II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction of update", text: "Update from right to left, or the left neighbour is already overwritten." },
    { name: "Formula route", text: "Use the binomial coefficient to compute a single cell directly." },
  ],
  patterns: [
    { name: "In-place row", text: "One array holds the previous row while it becomes the next." },
    { name: "Add left neighbour", text: "Each new cell is the old cell plus the old cell before it." },
  ],
};
