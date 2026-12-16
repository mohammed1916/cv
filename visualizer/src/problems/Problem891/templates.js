// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 907, title: "Sum of Subarray Minimums", relation: 'similar_to', pattern: "count how often each value is the extreme" },
  { number: 2681, title: "Power of Heroes", relation: 'similar_to', pattern: "sum over subsets with powers of two" },
  { number: 1498, title: "Number of Subsequences That Satisfy the Given Sum Condition", relation: 'similar_to', pattern: "sort, then count subsets by powers of two" },
];

export const template = {
  category: "Math",
  pattern: "Contribution by sorted position",
  templateName: "sum-of-subsequence-widths",
  title: "Sum of Subsequence Widths",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Power table", text: "Precompute powers of two modulo 10^9 + 7." },
    { name: "Sign", text: "Add as a maximum, subtract as a minimum." },
  ],
  patterns: [
    { name: "Sort first", text: "Order tells how many elements are smaller or larger." },
    { name: "Powers of two", text: "An element with i smaller values is the max of 2^i subsequences." },
  ],
};
