// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 36, title: "Valid Sudoku", relation: 'similar_to', pattern: "check grid rules on fixed windows" },
  { number: 661, title: "Image Smoother", relation: 'similar_to', pattern: "examine 3 by 3 windows" },
];

export const template = {
  category: "Matrix",
  pattern: "Sliding window check",
  templateName: "magic-squares-in-grid",
  title: "Magic Squares In Grid",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Window size", text: "Change 3 by 3 and the target sum for other squares." },
    { name: "Quick filter", text: "Test the centre first to reject most windows early." },
  ],
  patterns: [
    { name: "Digits once", text: "Check each digit from 1 to 9 appears once." },
    { name: "Line sums", text: "Check all rows, columns and diagonals have equal sums." },
  ],
};
