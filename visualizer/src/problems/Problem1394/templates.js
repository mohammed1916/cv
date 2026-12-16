// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Count, then compare to the value.
import { python } from './algorithm';

const SIMILAR = [
  { number: 169, title: "Majority Element", relation: "similar_to", pattern: "count to find a special value" },
  { number: 347, title: "Top K Frequent Elements", relation: "similar_to", pattern: "frequency counts" },
  { number: 217, title: "Contains Duplicate", relation: "similar_to", pattern: "counting with a map" },
];

export const template = {
  category: "Frequency Counting",
  pattern: "Count, then compare to the value",
  templateName: "count-then-compare-to-the-value",
  title: "Find Lucky Integer in an Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Condition", text: "Test a different relation between count and value." },
    { name: "Pick", text: "Choose the smallest instead of the largest." },
  ],
  patterns: [
    { name: "Count table", text: "A map or array holds the counts." },
    { name: "Max of matches", text: "Keep the best matching value." },
  ],
};
