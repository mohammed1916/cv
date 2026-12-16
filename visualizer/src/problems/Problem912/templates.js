// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Sorting",
  pattern: "Merge sort",
  templateName: "problem912-merge-sort",
  title: "Sort an Array",
  similarProblems: [
    { number: 88, title: "Merge Sorted Array", relation: 'similar_to', pattern: "merge two sorted runs" },
    { number: 148, title: "Sort List", relation: 'similar_to', pattern: "merge sort on a linked list" },
    { number: 315, title: "Count of Smaller Numbers After Self", relation: 'similar_to', pattern: "count during the merge step" },
  ],
  code: python,
  commonChanges: [
    { name: "Order", text: "Flip the comparison in the merge to sort in the opposite order." },
    { name: "Extra output", text: "Counting inversions only adds a counter when a right element jumps ahead." },
  ],
  patterns: [
    { name: "Split in halves", text: "Cut the range at the middle until single elements remain." },
    { name: "Merge two runs", text: "Repeatedly take the smaller front element from the two sorted halves." },
  ],
};
