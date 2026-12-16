// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Compare start values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1673, title: "Find the Most Competitive Subsequence", relation: 'similar_to', pattern: "lexicographic choice" },
  { number: 239, title: "Sliding Window Maximum", relation: 'similar_to', pattern: "window scan" },
];

export const template = {
  category: "Array",
  pattern: "Compare start values",
  templateName: 'problem1708-main',
  title: "Largest Subarray Length K",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Distinctness", text: "Without distinct values compare windows." },
    { name: "Output", text: "Return the start index." },
  ],
  patterns: [
    { name: "First value decides", text: "Distinct values settle at the first element." },
    { name: "Limit start", text: "Starts with at least k values." },
  ],
};
