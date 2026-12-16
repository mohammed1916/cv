// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 907, title: "Sum of Subarray Minimums", relation: 'similar_to', pattern: "each value is the minimum over a range" },
  { number: 2104, title: "Sum of Subarray Ranges", relation: 'similar_to', pattern: "add a statistic over all subarrays" },
  { number: 84, title: "Largest Rectangle in Histogram", relation: 'similar_to', pattern: "extent of each minimum" },
];

export const template = {
  category: "Monotonic stack",
  pattern: "Contribution with prefix-of-prefix sums",
  templateName: "sum-of-total-strength-of-wizards",
  title: "Sum of Total Strength of Wizards",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Modulus", text: "Take sums modulo a prime and fix negative differences." },
    { name: "Maximum", text: "Use the maximum instead of the minimum with reversed comparisons." },
  ],
  patterns: [
    { name: "Extent", text: "Find the range where each value is the minimum." },
    { name: "Prefix of prefix", text: "Sums of ranges over all windows come from a second prefix sum." },
  ],
};
