// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Check that each row and each column holds every number from 1 to n exactly once.
import { python } from './algorithm';

const SIMILAR = [
  { number: 36, title: "Valid Sudoku", relation: 'similar_to', pattern: "rows and columns without repeats" },
  { number: 74, title: "Search a 2D Matrix", relation: 'similar_to', pattern: "matrix traversal" },
  { number: 73, title: "Set Matrix Zeroes", relation: 'similar_to', pattern: "row and column marking" },
];

export const template = {
  category: "Hash set",
  pattern: "Seen set per line",
  templateName: "row-column-set",
  title: "Check if Every Row and Column Contains All Numbers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Add boxes", text: "Also check sub-squares." },
    { name: "Missing value", text: "Report which value is missing." },
  ],
  patterns: [
    { name: "Set per line", text: "Insert and test each value in a set." },
    { name: "Size test", text: "A line is valid when its set has n values." },
  ],
};
