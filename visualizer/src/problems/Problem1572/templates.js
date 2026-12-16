// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Diagonal indexing.
import { python } from './algorithm';

const SIMILAR = [
  { number: 48, title: "Rotate Image", relation: 'similar_to', pattern: "indexing a square matrix" },
  { number: 54, title: "Spiral Matrix", relation: 'similar_to', pattern: "walking cells of a matrix" },
];

export const template = {
  category: "Matrix",
  pattern: "Diagonal indexing",
  templateName: "diagonal-sum",
  title: "Matrix Diagonal Sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Skip the centre", text: "Subtract the centre only when the size is odd." },
    { name: "One diagonal", text: "Sum only the main diagonal." },
  ],
  patterns: [
    { name: "Row and column index", text: "The anti diagonal uses column n minus 1 minus row." },
    { name: "Overlap once", text: "Remove the shared cell a single time." },
  ],
};
