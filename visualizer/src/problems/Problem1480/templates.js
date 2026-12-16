// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Running total.
import { python } from './algorithm';

const SIMILAR = [
  { number: 303, title: "Range Sum Query - Immutable", relation: 'similar_to', pattern: "prefix sums for range queries" },
  { number: 724, title: "Find Pivot Index", relation: 'similar_to', pattern: "compare a prefix with a suffix" },
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "prefix sums as keys" },
];

export const template = {
  category: "Prefix sum",
  pattern: "Running total",
  templateName: "prefix-running-sum",
  title: "Running Sum of 1d Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Range sum", text: "Subtract two prefixes to get any range total." },
    { name: "Running product", text: "Multiply instead of add." },
  ],
  patterns: [
    { name: "Accumulator", text: "One variable carries the total forward." },
    { name: "In place", text: "Write over the input to avoid extra space." },
  ],
};
