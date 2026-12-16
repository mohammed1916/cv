// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hash Table",
  pattern: "Seen set",
  templateName: "problem961-seen-set",
  title: "N-Repeated Element in Size 2N Array",
  similarProblems: [
    { number: 217, title: "Contains Duplicate", relation: 'similar_to', pattern: "first repeated value" },
    { number: 136, title: "Single Number", relation: 'similar_to', pattern: "find the odd one out" },
    { number: 169, title: "Majority Element", relation: 'similar_to', pattern: "value with the most copies" },
  ],
  code: python,
  commonChanges: [
    { name: "Repeat count", text: "Use a counter instead of a set when the repeat count matters." },
    { name: "Early exit", text: "Return as soon as a value appears a second time." },
  ],
  patterns: [
    { name: "Record seen values", text: "Add each value to a set and stop at the first repeat." },
    { name: "Count rule", text: "Only one value repeats, so the first repeat is the answer." },
  ],
};
