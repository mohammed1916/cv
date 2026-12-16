// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: "Post-order subtree sum and size",
  templateName: 'count-nodes-equal-to-average-of-subtree',
  title: 'Count Nodes Equal to Average of Subtree',
  similarProblems: [
    { number: 508, title: "Most Frequent Subtree Sum", relation: "similar_to", pattern: "return a sum from every subtree in one pass" },
    { number: 1120, title: "Maximum Average Subtree", relation: "similar_to", pattern: "sum and size from each subtree to compute an average" },
  ],
  code: python,
  commonChanges: [
    { name: "Rounding rule", text: "Change floor division to ordinary division if the average should not be rounded down." },
    { name: "Different test", text: "Compare the root value against the subtree maximum, minimum or size instead of the average." },
  ],
  patterns: [
    { name: "Post-order return", text: "Each call returns its subtree sum and size, so the parent can combine them." },
    { name: "Count at the root", text: "The test for a node happens after both children report, using the combined totals." },
  ],
};
