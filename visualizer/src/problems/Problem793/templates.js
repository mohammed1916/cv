// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: monotone zero count.
import { python } from './algorithm'

const SIMILAR = [
  { number: 172, title: "Factorial Trailing Zeroes", relation: 'similar_to', pattern: "same monotone zero count idea" },
  { number: 69, title: "Sqrt(x)", relation: 'similar_to', pattern: "same monotone zero count idea" },
];

export const template = {
  category: "Binary search",
  pattern: "Monotone zero count",
  templateName: "trailing-zero-search",
  title: "Preimage Size of Factorial Zeroes Function",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Zero count", text: "Count factors of five by repeated division." },
    { name: "Answer", text: "Five if the count hits k exactly, otherwise zero." },
  ],
  patterns: [
    { name: "Monotone function", text: "Zero counts never decrease." },
    { name: "Upper bound", text: "Use five times k plus a bit." },
  ],
};
