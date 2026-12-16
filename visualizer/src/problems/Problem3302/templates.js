// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 392, title: "Is Subsequence", relation: "similar_to", pattern: "match a word as a subsequence" },
  { number: 2486, title: "Append Characters to String to Make Subsequence", relation: "similar_to", pattern: "greedy subsequence matching" },
];

export const template = {
  category: 'Array',
  pattern: 'Greedy with precomputed suffix matches',
  templateName: 'approach-greedy-with-precomputed-suffix-matches',
  title: "Find the Lexicographically Smallest Valid Sequence",
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: "Mismatch budget", text: "Change the number of allowed mismatches; the table of suffix matches grows by one row." },
    { name: "Return indices", text: "Return the chosen indices rather than just whether one exists." },
    { name: "Tie rule", text: "Take the smallest index available to keep the sequence lexicographically smallest." },
  ],
  patterns: [
    { name: "Suffix match table", text: "Precompute, from the right, the latest index where the rest can still match." },
    { name: "Greedy from left", text: "Pick the smallest index for each letter, using the one allowed mismatch only when needed." },
  ],
};
