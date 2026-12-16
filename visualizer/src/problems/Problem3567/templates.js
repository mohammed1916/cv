// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sort each window",
  templateName: "minimum-absolute-difference-in-sliding-submatrix",
  title: "Minimum Absolute Difference in Sliding Submatrix",
  similarProblems: [
    { number: 1200, title: 'Minimum Absolute Difference', relation: 'similar_to', pattern: 'sort values and compare neighbours' },
    { number: 2373, title: 'Largest Local Values in a Matrix', relation: 'similar_to', pattern: 'a window over a matrix' },
  ],
  code: python,
  commonChanges: [
    { name: 'Largest gap', text: 'For the largest gap, compare only the extremes.' },
    { name: 'Different window', text: 'Change the window size; the scan changes with it.' },
    { name: 'Duplicates', text: 'Equal values in a window are skipped.' },
  ],
  patterns: [
    { name: "Sort each window", text: "Collect the values of each submatrix, sort them, and compare neighbours." },
  ],
};
