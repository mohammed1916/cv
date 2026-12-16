// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Histogram per row",
  templateName: "max-rectangle-rows",
  title: "Maximal Rectangle",
  similarProblems: [
    { number: 84, title: "Largest Rectangle in Histogram", relation: 'similar_to', pattern: "histogram per row" },
    { number: 221, title: "Maximal Square", relation: 'similar_to', pattern: "histogram per row" },
    { number: 42, title: "Trapping Rain Water", relation: 'similar_to', pattern: "histogram per row" },
  ],
  code: python,
  commonChanges: [
    { name: "Square only", text: "Use a single table where each cell is the smallest of three neighbours plus one." },
    { name: "Zero count", text: "Count only rows or columns of zeros instead." },
  ],
  patterns: [
    { name: "Heights", text: "Row heights grow by one on a one and reset on a zero." },
    { name: "Stack per row", text: "Solve each row of heights with a monotonic stack." },
  ],
};
