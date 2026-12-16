// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sorted prefix and suffix.
import { python } from './algorithm';

const SIMILAR = [
  { number: 581, title: "Shortest Unsorted Continuous Subarray", relation: 'similar_to', pattern: "a segment to fix a sorted order" },
  { number: 26, title: "Remove Duplicates from Sorted Array", relation: 'similar_to', pattern: "working on a sorted array" },
  { number: 11, title: "Container With Most Water", relation: 'similar_to', pattern: "two pointers shrinking inward" },
];

export const template = {
  category: "Two pointers",
  pattern: "Sorted prefix and suffix",
  templateName: "prefix-suffix-merge",
  title: "Shortest Subarray to be Removed to Make Array Sorted",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Remove nothing", text: "Return zero when the array is already sorted." },
    { name: "Strict order", text: "Require each next value to be strictly larger." },
  ],
  patterns: [
    { name: "Longest prefix and suffix", text: "The kept parts are the sorted ends." },
    { name: "Merge pointers", text: "Move pointers to join the best pair." },
  ],
};
