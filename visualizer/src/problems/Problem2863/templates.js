import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Array',
  pattern: 'Compare each pair of ends',
  templateName: 'problem2863-main',
  title: 'Maximum Length of Semi-Decreasing Subarrays',
  similarProblems: [
    { number: 962, title: "Maximum Width Ramp", relation: "similar_to", pattern: "longest span between two positions under a value rule" },
    { number: 674, title: "Longest Continuous Increasing Subsequence", relation: "similar_to", pattern: "scan for the longest run that obeys an ordering rule" },
  ],
  code: python,
  commonChanges: [
    { name: "Opposite order", text: "If the first value must be smaller than the last, swap the comparison and the scan direction." },
    { name: "Fast version", text: "A prefix maximum and a suffix minimum with two pointers replace the quadratic scan." },
  ],
  patterns: [
    { name: "Compare each pair of ends", text: "For each left end, look for the farthest right end with a smaller value." },
    { name: "Far end inward", text: "Start each left end from the far right and stop at the first valid right end to get the longest span." },
    { name: "No valid pair", text: "If no span has a larger first value, return 0 rather than a length of 1." },
  ],
};
