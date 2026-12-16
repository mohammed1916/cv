// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sorting",
  pattern: "Compare with sorted copy",
  templateName: "problem1051-compare-with-sorted-copy",
  title: "Height checker",
  similarProblems: [
    { number: 75, title: "Sort Colors", relation: 'similar_to', pattern: "order values with a counting idea" },
    { number: 561, title: "Array Partition", relation: 'similar_to', pattern: "sorting reveals the answer" },
  ],
  code: python,
  commonChanges: [
    { name: "Counting sort", text: "With small values, counting sort replaces the full sort." },
    { name: "Mismatch rule", text: "Count positions that differ, not the number of moves." },
  ],
  patterns: [
    { name: "Sorted copy", text: "Compare the original with its sorted copy index by index." },
    { name: "Counting sort", text: "Small bounded values allow a count array for linear time." },
  ],
};
