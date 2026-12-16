// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Add up the difference between the largest and smallest value of every contiguous subarray.
import { python } from './algorithm';

const SIMILAR = [
  { number: 907, title: "Sum of Subarray Minimums", relation: 'similar_to', pattern: "each element is the minimum of a block of subarrays" },
  { number: 84, title: "Largest Rectangle in Histogram", relation: 'similar_to', pattern: "nearest smaller on both sides" },
  { number: 496, title: "Next Greater Element I", relation: 'similar_to', pattern: "next greater with a stack" },
];

export const template = {
  category: "Monotonic stack",
  pattern: "Contribution of each element",
  templateName: "stack-contribution",
  title: "Sum of Subarray Ranges",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Only minimums", text: "Run just the minimum stack." },
    { name: "Brute force", text: "For short arrays, track a running max and min while extending the right end." },
  ],
  patterns: [
    { name: "Left and right reach", text: "Find how far each element stays the extreme on each side." },
    { name: "Multiply reaches", text: "Subarrays counted equal left choices times right choices." },
  ],
};
