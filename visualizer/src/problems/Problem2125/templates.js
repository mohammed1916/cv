// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count laser beams between each pair of consecutive rows that contain devices.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1672, title: "Richest Customer Wealth", relation: 'similar_to', pattern: "count per row and compare" },
  { number: 766, title: "Toeplitz Matrix", relation: 'similar_to', pattern: "compare neighbouring rows" },
  { number: 1252, title: "Cells with Odd Values in a Matrix", relation: 'similar_to', pattern: "row-wise counting" },
];

export const template = {
  category: "Counting",
  pattern: "Previous non-empty row",
  templateName: "previous-row-product",
  title: "Number of Laser Beams in a Bank",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Columns", text: "Run the same rule on columns." },
    { name: "Non-adjacent", text: "Skip rows and keep the last non-empty count." },
  ],
  patterns: [
    { name: "Remember previous count", text: "Keep the last non-zero row count." },
    { name: "Multiply and add", text: "Add the product when the next non-zero row appears." },
  ],
};
