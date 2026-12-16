// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Path search with undo",
  templateName: "problem980-path-search-with-undo",
  title: "Unique Paths III",
  similarProblems: [
    { number: 62, title: "Unique Paths", relation: 'similar_to', pattern: "grid path counting" },
    { number: 63, title: "Unique Paths II", relation: 'similar_to', pattern: "paths with blocked cells" },
    { number: 79, title: "Word Search", relation: 'similar_to', pattern: "DFS path with undo on a grid" },
  ],
  code: python,
  commonChanges: [
    { name: "Cover rule", text: "Count empty cells first, and succeed only when the path covers them all." },
    { name: "Mark and unmark", text: "Mark a cell visited on entry and clear it on exit." },
  ],
  patterns: [
    { name: "DFS with backtrack", text: "Try four moves from each cell and undo the mark after." },
    { name: "Count at the end", text: "Add one when the end cell is reached with no empty cells left." },
  ],
};
