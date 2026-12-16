// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Row and column tallies.
import { python } from './algorithm';

const SIMILAR = [
  { number: 73, title: "Set Matrix Zeroes", relation: 'similar_to', pattern: "row and column markers" },
  { number: 36, title: "Valid Sudoku", relation: 'similar_to', pattern: "row and column checks" },
];

export const template = {
  category: "Matrix",
  pattern: "Row and column tallies",
  templateName: "row-col-tallies",
  title: "Special Positions in a Binary Matrix",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Sum condition", text: "Test another property of the row and column." },
    { name: "Count zeros", text: "Count all-zero rows instead." },
  ],
  patterns: [
    { name: "Two passes", text: "Count first, then test each cell." },
    { name: "Row and column sums", text: "A cell is special when both sums equal one." },
  ],
};
