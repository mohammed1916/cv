// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Track counts that end in zero and in one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 940, title: "Distinct Subsequences II", relation: 'similar_to', pattern: "counts distinct subsequences" },
  { number: 115, title: "Distinct Subsequences", relation: 'similar_to', pattern: "subsequence counts" },
];

export const template = {
  category: "Dynamic programming on subsequences",
  pattern: "End-in-zero and end-in-one counts",
  templateName: "end-char-counts",
  title: "Unique good subsequences",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Modulo", text: "Take each count modulo the required prime." },
    { name: "Other alphabet", text: "Keep a count per last letter." },
  ],
  patterns: [
    { name: "Count by last digit", text: "One count for each last character." },
    { name: "Extend by append", text: "Appending extends old subsequences." },
  ],
};
