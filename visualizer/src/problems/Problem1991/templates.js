// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compare the left running sum with the total minus it.
import { python } from './algorithm';

const SIMILAR = [
  { number: 724, title: "Find Pivot Index", relation: 'similar_to', pattern: "equal left and right sums" },
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "prefix sums" },
];

export const template = {
  category: "Prefix sums",
  pattern: "Prefix against total",
  templateName: "prefix-total-balance",
  title: "Middle index with equal sides",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rightmost", text: "Scan from the right." },
    { name: "Sum of two parts", text: "Use any split rule." },
  ],
  patterns: [
    { name: "Total once", text: "Compute the total first." },
    { name: "Left sum", text: "Keep a running prefix." },
  ],
};
