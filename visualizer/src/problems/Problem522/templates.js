// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String subsequence check",
  pattern: "Test each candidate against the rest",
  templateName: "test-each-candidate-against-the-rest",
  title: "Longest Uncommon Subsequence II",
  similarProblems: [
    { number: 521, title: "Longest Uncommon Subsequence I", relation: 'similar_to', pattern: "test each candidate against the rest" },
    { number: 392, title: "Is Subsequence", relation: 'similar_to', pattern: "test each candidate against the rest" },
  ],
  code: python,
  commonChanges: [
    { name: "Sort order", text: "Sort by length descending to stop early." },
    { name: "Subsequence test", text: "Use a two pointer scan to test a subsequence." },
  ],
  patterns: [
    { name: "Candidate loop", text: "Each string is a candidate answer against all others." },
    { name: "Early exit", text: "Stop when the first candidate that passes is found in length order." },
  ],
};
