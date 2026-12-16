// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Binary search the tails array for where the new value goes.
import { python } from './algorithm';

const SIMILAR = [
  { number: 300, title: "Longest Increasing Subsequence", relation: 'similar_to', pattern: "tails array with binary search" },
  { number: 354, title: "Russian Doll Envelopes", relation: 'similar_to', pattern: "increasing subsequence after sorting" },
];

export const template = {
  category: "Binary search on tails",
  pattern: "Longest non-decreasing subsequence",
  templateName: "tails-binary-search",
  title: "Obstacle course lengths",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Strict increase", text: "Use lower bound instead of upper bound." },
    { name: "Return the sequence", text: "Store predecessors to rebuild it." },
  ],
  patterns: [
    { name: "Tails array", text: "tails[i] holds the smallest end for length i + 1." },
    { name: "Upper bound", text: "Equal values may extend the course." },
  ],
};
