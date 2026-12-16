// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// A value qualifies when everything left is smaller and everything right is bigger.
import { python } from './algorithm';

const SIMILAR = [
  { number: 704, title: "Binary Search", relation: 'similar_to', pattern: "search on a sorted array" },
  { number: 33, title: "Search in Rotated Sorted Array", relation: 'similar_to', pattern: "binary search with conditions" },
];

export const template = {
  category: "Prefix and suffix",
  pattern: "Prefix maximum and suffix minimum",
  templateName: "prefix-max-suffix-min",
  title: "Binary searchable values",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Duplicates", text: "Use non-strict comparisons and count equal values carefully." },
    { name: "Return values", text: "List the qualifying values." },
  ],
  patterns: [
    { name: "Left max, right min", text: "Check both sides for each position." },
    { name: "One pass each way", text: "Two scans give both arrays." },
  ],
};
