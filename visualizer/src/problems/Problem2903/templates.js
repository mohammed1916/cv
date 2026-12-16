import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Array',
  pattern: 'Check all index pairs',
  templateName: 'problem2903-main',
  title: 'Find Indices With Index and Value Difference I',
  similarProblems: [
    { number: 220, title: "Contains Duplicate III", relation: "similar_to", pattern: "index gap and value gap tested together" },
    { number: 219, title: "Contains Duplicate II", relation: "similar_to", pattern: "index distance condition" },
    { number: 2905, title: "Find Indices With Index and Value Difference II", relation: "variation_of", pattern: "the same task with larger inputs" },
  ],
  code: python,
  commonChanges: [
    { name: "Larger input", text: "Replace the double loop with tracking the min and max seen far enough back, as in the II version." },
    { name: "Return all pairs", text: "Collect every valid pair instead of returning the first." },
  ],
  patterns: [
    { name: "Check all index pairs", text: "Test each pair of indexes against both thresholds." },
    { name: "Both gaps", text: "A pair needs index gap and value gap together; checking one alone is not enough." },
    { name: "Zero thresholds", text: "With thresholds of 0 the same index can pair with itself." },
  ],
};
