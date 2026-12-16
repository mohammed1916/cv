import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Count by power-of-1000 thresholds",
  templateName: "digit-length-closed-form",
  title: "Count commas in range II",
  similarProblems: [
    { number: 400, title: "Nth Digit", relation: "similar_to", pattern: "reason about numbers by digit-length groups" },
    { number: 357, title: "Count Numbers with Unique Digits", relation: "similar_to", pattern: "count by how many digits a number has" },
  ],
  code: python,
  commonChanges: [
    { name: "Larger limit", text: "Use a big-integer n; the same loop works because it runs only a few times." },
    { name: "Other separator width", text: "Change the group size from 1000 to the statement size." },
    { name: "Digits written", text: "Count digits instead of commas by adding the length of each size class." },
  ],
  patterns: [
    { name: "One comma per threshold", text: "Each power of 1000 up to n adds one comma for every number at or above it." },
    { name: "Closed form", text: "Summation is a short loop, not a scan of every integer." },
  ],
};
