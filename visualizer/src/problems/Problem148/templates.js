// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 21, title: "Merge Two Sorted Lists", relation: "similar_to", pattern: "the merge step" },
  { number: 876, title: "Middle of the Linked List", relation: "similar_to", pattern: "finding the split" },
  { number: 147, title: "Insertion Sort List", relation: "similar_to", pattern: "a simpler but slower list sort" },
];

export const template = {
  category: "Divide and conquer",
  pattern: "List merge sort",
  templateName: "list-merge-sort",
  title: "Sort List",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Top-down or bottom-up", text: "Bottom-up merging removes the recursion and uses constant space." },
    { name: "Order", text: "Reverse the merge comparison for descending order." },
  ],
  patterns: [
    { name: "Split with two pointers", text: "The slow pointer marks the end of the first half." },
    { name: "Merge sorted halves", text: "Link the smaller head each time." },
  ],
};
