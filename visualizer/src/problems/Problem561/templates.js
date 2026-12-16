// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy and sorting",
  pattern: "Sort and take alternate values",
  templateName: "sort-and-take-alternate-values",
  title: "Array Partition",
  similarProblems: [
    { number: 455, title: "Assign Cookies", relation: 'similar_to', pattern: "sort and take alternate values" },
    { number: 881, title: "Boats to Save People", relation: 'similar_to', pattern: "sort and take alternate values" },
  ],
  code: python,
  commonChanges: [
    { name: "Take the larger", text: "Take the odd positions to sum the larger numbers." },
    { name: "Counting sort", text: "For small values, use counting sort for linear time." },
  ],
  patterns: [
    { name: "Adjacent pairing", text: "Pair neighbors in sorted order." },
    { name: "Alternate sum", text: "Sum indexes 0, 2, 4 and so on." },
  ],
};
