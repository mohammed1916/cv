// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: search on the answer.
import { python } from './algorithm'

const SIMILAR = [
  { number: 378, title: "Kth Smallest Element in a Sorted Matrix", relation: 'similar_to', pattern: "same search on the answer idea" },
  { number: 668, title: "Kth Smallest Number in Multiplication Table", relation: 'similar_to', pattern: "same search on the answer idea" },
];

export const template = {
  category: "Binary search",
  pattern: "Search on the answer",
  templateName: "binary-search-count",
  title: "Find K-th Smallest Pair Distance",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count function", text: "Replace the pair count with any monotone count of items at most a limit." },
    { name: "Search range", text: "Bound the answer between zero and the spread of the values." },
  ],
  patterns: [
    { name: "Sort first", text: "Sorting lets a window count close pairs in linear time." },
    { name: "Binary search on value", text: "Narrow to the first distance whose count reaches k." },
  ],
};
