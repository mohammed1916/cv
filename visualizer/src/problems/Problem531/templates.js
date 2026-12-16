// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Matrix counting",
  pattern: "Row and column counts",
  templateName: "row-and-column-counts",
  title: "Lonely Pixel I",
  similarProblems: [
    { number: 533, title: "Lonely Pixel II", relation: 'similar_to', pattern: "row and column counts" },
    { number: 36, title: "Valid Sudoku", relation: 'similar_to', pattern: "row and column counts" },
  ],
  code: python,
  commonChanges: [
    { name: "Count limit", text: "Allow N pixels per line by changing the test from one to N." },
    { name: "Two passes", text: "Count first, then check each cell." },
  ],
  patterns: [
    { name: "Row and column tallies", text: "Keep one counter per row and one per column." },
    { name: "Check the cell", text: "Test a black cell against both tallies." },
  ],
};
