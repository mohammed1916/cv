// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 28, title: "Find the Index of the First Occurrence in a String", relation: "similar_to", pattern: "search for a pattern in a string" },
  { number: 1392, title: "Longest Happy Prefix", relation: "similar_to", pattern: "prefix and suffix matching" },
];

export const template = {
  category: 'String',
  pattern: 'Check each start',
  templateName: 'problem3303-main',
  title: 'Find the Occurrence of First Almost Equal Substring',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Mismatch limit", text: "Allow a different number of mismatches by changing the count." },
    { name: "Z function", text: "Use prefix matches and suffix matches to check each start in constant time." },
    { name: "Last start", text: "Return the first start index, or minus one if none works." },
  ],
  patterns: [
    { name: "Every start", text: "Test each start and count the letters that differ." },
    { name: "One mismatch", text: "A start works when at most one letter differs." },
  ],
};
