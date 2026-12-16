// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Matrix counting",
  pattern: "Row pattern and column count",
  templateName: "row-pattern-and-column-count",
  title: "Lonely Pixel II",
  similarProblems: [
    { number: 531, title: "Lonely Pixel I", relation: 'similar_to', pattern: "row pattern and column count" },
    { number: 36, title: "Valid Sudoku", relation: 'similar_to', pattern: "row pattern and column count" },
  ],
  code: python,
  commonChanges: [
    { name: "N value", text: "Change N to alter the column count test." },
    { name: "Row compare", text: "Compare rows by their string form." },
  ],
  patterns: [
    { name: "Row signature", text: "Use the row as a key and count how often each appears." },
    { name: "Column filter", text: "Keep columns with exactly N blacks." },
  ],
};
