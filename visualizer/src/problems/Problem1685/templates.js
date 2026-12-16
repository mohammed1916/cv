// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Left and right contribution.
import { python } from './algorithm';

const SIMILAR = [
  { number: 238, title: "Product of Array Except Self", relation: 'similar_to', pattern: "left and right passes" },
  { number: 724, title: "Find Pivot Index", relation: 'similar_to', pattern: "prefix against total" },
];

export const template = {
  category: "Prefix Sum",
  pattern: "Left and right contribution",
  templateName: 'problem1685-main',
  title: "Sum of Absolute Differences in a Sorted Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Metric", text: "Change to squared differences using squared prefix sums." },
    { name: "Unsorted", text: "Sort with indices first." },
  ],
  patterns: [
    { name: "Prefix and suffix", text: "Left counts times value minus left sum." },
    { name: "Sorted order", text: "Removes the absolute value." },
  ],
};
