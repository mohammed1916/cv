// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Contribution of each element.
import { python } from './algorithm';

const SIMILAR = [
  { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "sums of contiguous slices" },
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "counting contiguous slices" },
];

export const template = {
  category: "Math",
  pattern: "Contribution of each element",
  templateName: "element-contribution",
  title: "Sum of All Odd Length Subarrays",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Even length", text: "Count the even length subarrays instead." },
    { name: "Brute force", text: "Sum each odd length with prefix sums." },
  ],
  patterns: [
    { name: "Left and right choices", text: "Each slice picks a start and an end." },
    { name: "Odd length means matching parity", text: "Both sides contribute counts of matching parity." },
  ],
};
