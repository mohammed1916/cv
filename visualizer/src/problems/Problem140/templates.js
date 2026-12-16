// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 139, title: "Word Break", relation: "similar_to", pattern: "only yes or no is needed" },
  { number: 131, title: "Palindrome Partitioning", relation: "similar_to", pattern: "enumerate every valid cut" },
  { number: 93, title: "Restore IP Addresses", relation: "similar_to", pattern: "cut a string into valid parts" },
];

export const template = {
  category: "Backtracking with memo",
  pattern: "Memoised segmentation",
  templateName: "word-break-memo",
  title: "Word Break II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Existence only", text: "Return a boolean from a table instead of the list of sentences." },
    { name: "Cut rule", text: "Replace the word test with another piece-validity test." },
  ],
  patterns: [
    { name: "Cache by start", text: "Store the sentences from each start index so they are built once." },
    { name: "Join with spaces", text: "Prefix each tail sentence with the chosen word." },
  ],
};
