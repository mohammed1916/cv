// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Matrix dynamic programming",
  pattern: "Four direction tables",
  templateName: "four-direction-tables",
  title: "Longest Line of Consecutive One in Matrix",
  similarProblems: [
    { number: 221, title: "Maximal Square", relation: 'similar_to', pattern: "four direction tables" },
    { number: 1277, title: "Count Square Submatrices with All Ones", relation: 'similar_to', pattern: "four direction tables" },
  ],
  code: python,
  commonChanges: [
    { name: "Directions", text: "Add or remove directions from the table." },
    { name: "Space", text: "Keep only the previous row to save memory." },
  ],
  patterns: [
    { name: "Four counters", text: "Horizontal, vertical, diagonal and anti-diagonal." },
    { name: "Extend from neighbor", text: "Each direction extends the neighbor behind it." },
  ],
};
