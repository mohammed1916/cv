// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// List the spreadsheet cells in a rectangular range ordered by column and then row.
import { python } from './algorithm';

const SIMILAR = [
  { number: 168, title: "Excel Sheet Column Title", relation: 'similar_to', pattern: "spreadsheet labels" },
  { number: 171, title: "Excel Sheet Column Number", relation: 'similar_to', pattern: "spreadsheet letters" },
  { number: 54, title: "Spiral Matrix", relation: 'similar_to', pattern: "ordered matrix traversal" },
];

export const template = {
  category: "String",
  pattern: "Nested loops over labels",
  templateName: "column-then-row",
  title: "Cells in a Range on an Excel Sheet",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Row first", text: "Swap the loops." },
    { name: "Wider columns", text: "Convert column numbers to letters." },
  ],
  patterns: [
    { name: "Outer column", text: "Loop letters in the outer loop." },
    { name: "Inner row", text: "Loop rows in the inner loop." },
  ],
};
