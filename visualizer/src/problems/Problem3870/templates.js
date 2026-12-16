import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Count by power-of-1000 thresholds",
  templateName: "digit-group-count",
  title: "Count commas in range",
  similarProblems: [
    { number: 400, title: "Nth Digit", relation: "similar_to", pattern: "reason about numbers by digit-length groups" },
    { number: 357, title: "Count Numbers with Unique Digits", relation: "similar_to", pattern: "count by how many digits a number has" },
  ],
  code: python,
  commonChanges: [
    { name: "Other separator width", text: "Use a group size of ten or a million to model a different grouping rule." },
    { name: "Range [a, b]", text: "Answer the count up to b minus the count up to a - 1." },
    { name: "Count digits instead", text: "Count digits written by summing lengths per group in the same way." },
  ],
  patterns: [
    { name: "One comma per threshold", text: "Every number at least 1000 has one comma, at least 10^6 a second, and so on." },
    { name: "Closed form", text: "The loop runs a few times, adding n - threshold + 1 for each." },
  ],
};
