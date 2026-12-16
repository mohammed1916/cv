import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Array",
  pattern: "Alternating run with one deletion",
  templateName: "one-break-window",
  title: "Longest alternating subarray after removing at most one element",
  similarProblems: [
    { number: 978, title: "Longest Turbulent Subarray", relation: "similar_to", pattern: "longest run whose steps alternate up and down" },
    { number: 1186, title: "Maximum Subarray Sum with One Deletion", relation: "similar_to", pattern: "one deletion allowed inside a run" },
  ],
  code: python,
  commonChanges: [
    { name: "No deletion", text: "Drop the outer loop and run the run-length scan once, which is the turbulent subarray problem." },
    { name: "Up to k deletions", text: "Track the run length per number of deletions used, with a small DP." },
    { name: "Strict versus equal", text: "Treat equal neighbours as a break; allowing them would join runs." },
  ],
  patterns: [
    { name: "Sign of each step", text: "Compare each neighbour pair as up, down or flat and extend the run only when the sign flips." },
    { name: "Brute force by deletion", text: "Try each deletion and rescan; prefix and suffix run lengths give an O(n) solution." },
  ],
};
