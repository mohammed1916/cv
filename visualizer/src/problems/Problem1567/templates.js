// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Positive and negative run lengths.
import { python } from './algorithm';

const SIMILAR = [
  { number: 152, title: "Maximum Product Subarray", relation: 'similar_to', pattern: "tracking positive and negative products" },
  { number: 53, title: "Maximum Subarray", relation: 'similar_to', pattern: "best value ending at each index" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Positive and negative run lengths",
  templateName: "sign-run-dp",
  title: "Maximum Length of Subarray With Positive Product",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Negative product", text: "Return the longest negative product instead." },
    { name: "Count", text: "Count the subarrays with positive product." },
  ],
  patterns: [
    { name: "Two lengths", text: "Keep the longest positive and longest negative run." },
    { name: "Zero resets", text: "Start again after a zero." },
  ],
};
