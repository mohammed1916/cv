// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 153, title: "Find Minimum in Rotated Sorted Array", relation: "similar_to", pattern: "same search without duplicates" },
  { number: 33, title: "Search in Rotated Sorted Array", relation: "similar_to", pattern: "find a target in a rotated array" },
  { number: 81, title: "Search in Rotated Sorted Array II", relation: "similar_to", pattern: "rotated search with duplicates" },
];

export const template = {
  category: "Binary search",
  pattern: "Rotated search with ties",
  templateName: "rotated-min-duplicates",
  title: "Find Minimum in Rotated Sorted Array II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Target search", text: "Compare with the target after deciding which half is sorted." },
    { name: "Worst case", text: "Many equal values make the search linear in the worst case." },
  ],
  patterns: [
    { name: "Compare with the right end", text: "The middle against the right end shows which side holds the drop." },
    { name: "Shrink on equal", text: "When values are equal drop the right end by one." },
  ],
};
