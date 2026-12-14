import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "minimum-sum-of-values-by-dividing-array",
  title: "Minimum Sum of Values by Dividing Array",
  similarProblems: [],
  code: python,
  commonChanges: [],
  patterns: [{ name: "Minimum Sum of Values by Dividing Array", text: "Split the array into pieces whose ANDs match the target values, paying each piece its last element, and keep the cheapest split." }],
};
