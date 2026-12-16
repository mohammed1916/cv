// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Counting",
  pattern: "Walk the counts",
  templateName: "problem1093-walk-the-counts",
  title: "Statistics from a large sample",
  similarProblems: [
    { number: 295, title: "Find Median from Data Stream", relation: 'similar_to', pattern: "median from counts or a heap" },
    { number: 347, title: "Top K Frequent Elements", relation: 'similar_to', pattern: "read the mode from counts" },
  ],
  code: python,
  commonChanges: [
    { name: "Median", text: "With an even total, average the two middle values." },
    { name: "Mode", text: "Pick the largest count; ties need a rule." },
  ],
  patterns: [
    { name: "Count array", text: "Index is the value and the entry is its count." },
    { name: "Cumulative count", text: "Use a running total to find the median position." },
  ],
};
