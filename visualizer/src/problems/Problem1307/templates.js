// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Assign digits with pruning",
  templateName: "problem1307-main",
  title: "Verbal Arithmetic Puzzle",
  similarProblems: [
    {
      "number": 37,
      "title": "Sudoku Solver",
      "relation": "similar_to",
      "pattern": "assignment with constraints"
    },
    {
      "number": 51,
      "title": "N-Queens",
      "relation": "similar_to",
      "pattern": "backtracking with constraints"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Different base", text: "Use a different set of digits." },
    { name: "Weighted check", text: "Give each letter a weight and require a sum of zero." },
  ],
  patterns: [
    { name: "Weight per letter", text: "A letter weight is its place value, positive for words and negative for the result." },
    { name: "Used digits", text: "Track which digits are taken." },
  ],
};
