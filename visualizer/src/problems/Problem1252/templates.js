// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Matrix",
  pattern: "Parity counting",
  templateName: "problem1252-main",
  title: "Cells with Odd Values in a Matrix",
  similarProblems: [
    {
      "number": 73,
      "title": "Set Matrix Zeroes",
      "relation": "similar_to",
      "pattern": "row and column marks"
    },
    {
      "number": 48,
      "title": "Rotate Image",
      "relation": "similar_to",
      "pattern": "matrix traversal"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Count by rows", text: "Count odd rows and odd columns and combine them without a grid." },
    { name: "More operations", text: "The same parity logic works for any number of increments." },
  ],
  patterns: [
    { name: "Parity only", text: "Only whether each row and column was hit an odd number of times matters." },
    { name: "Cell is row xor column", text: "A cell is odd when exactly one of its row or column is odd." },
  ],
};
