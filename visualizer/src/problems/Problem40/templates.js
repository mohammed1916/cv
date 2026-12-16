// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Backtracking",
  pattern: "Sorted choose and skip duplicates",
  templateName: "combination-sum-unique",
  title: "Combination Sum II",
  similarProblems: [
    { number: 39, title: "Combination Sum", relation: 'similar_to', pattern: "sorted choose and skip duplicates" },
    { number: 78, title: "Subsets", relation: 'similar_to', pattern: "sorted choose and skip duplicates" },
    { number: 90, title: "Subsets II", relation: 'similar_to', pattern: "sorted choose and skip duplicates" },
  ],
  code: python,
  commonChanges: [
    { name: "Reuse", text: "To allow reuse, stay on the same index instead of moving forward." },
    { name: "Fixed size", text: "Add a length check to make every combination the same size." },
  ],
  patterns: [
    { name: "Skip equal siblings", text: "After sorting, skip a value equal to the previous choice at the same level." },
    { name: "Prune by sum", text: "Stop a branch as soon as the remainder is negative or the next value is too large." },
  ],
};
