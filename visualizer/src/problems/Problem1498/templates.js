// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sorted pair with powers of two.
import { python } from './algorithm';

const SIMILAR = [
  { number: 167, title: "Two Sum II - Input Array Is Sorted", relation: 'similar_to', pattern: "two pointers on a sorted array" },
  { number: 15, title: "3Sum", relation: 'similar_to', pattern: "sorted array with two pointers" },
  { number: 16, title: "3Sum Closest", relation: 'similar_to', pattern: "moving pointers by a sum test" },
];

export const template = {
  category: "Two pointers",
  pattern: "Sorted pair with powers of two",
  templateName: "pair-count-power-two",
  title: "Number of Subsequences That Satisfy the Given Sum Condition",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Product limit", text: "Change the sum test to a product test." },
    { name: "Subarrays", text: "Count contiguous slices instead." },
  ],
  patterns: [
    { name: "Fix the smallest", text: "Each left value allows all subsets of the middle." },
    { name: "Precompute powers", text: "Store powers of two to avoid repeated work." },
  ],
};
