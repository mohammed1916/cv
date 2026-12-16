// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "number-of-valid-clock-times",
  title: "Number of Valid Clock Times",
  similarProblems: [
    { number: 1736, title: "Latest Time by Replacing Hidden Digits", relation: "similar_to", pattern: "options for each hidden digit" },
    { number: 949, title: "Largest Time for Given Digits", relation: "similar_to", pattern: "valid clock values" },
  ],
  code: python,
  commonChanges: [
    { name: "Counts by case", text: "Hour digit options depend on the other digit." },
    { name: "Different clock", text: "For a 12-hour clock change the limits." },
  ],
  patterns: [
    { name: "Hour count", text: "Count valid hours for the pattern." },
    { name: "Minute count", text: "Count valid minutes and multiply." },
  ],
};
