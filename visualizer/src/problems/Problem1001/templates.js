// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hash Table",
  pattern: "Counters for lines",
  templateName: "problem1001-counters-for-lines",
  title: "Grid Illumination",
  similarProblems: [
    { number: 51, title: "N-Queens", relation: 'similar_to', pattern: "row, column and diagonal sets" },
    { number: 36, title: "Valid Sudoku", relation: 'similar_to', pattern: "sets for conflicts" },
  ],
  code: python,
  commonChanges: [
    { name: "Lamp count", text: "Count lamps on each row, column and diagonal so a query is one lookup." },
    { name: "Switch off", text: "Remove lamps in the 3 by 3 block and update the counts." },
  ],
  patterns: [
    { name: "Four maps", text: "Row, column and two diagonals hold counts." },
    { name: "Lamp set", text: "Keep a set of lit cells to avoid double counting." },
  ],
};
