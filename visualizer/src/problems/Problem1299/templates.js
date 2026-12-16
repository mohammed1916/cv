// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Suffix maximum",
  templateName: "problem1299-main",
  title: "Replace Elements with Greatest Element on Right Side",
  similarProblems: [
    {
      "number": 739,
      "title": "Daily Temperatures",
      "relation": "similar_to",
      "pattern": "look at later elements"
    },
    {
      "number": 238,
      "title": "Product of Array Except Self",
      "relation": "similar_to",
      "pattern": "suffix scan"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Smallest on the right", text: "Track the minimum of the suffix instead." },
    { name: "Include self", text: "Compare with the element itself before storing." },
  ],
  patterns: [
    { name: "Right to left scan", text: "Keep the best value seen to the right." },
    { name: "In place", text: "Overwrite after remembering the old value." },
  ],
};
