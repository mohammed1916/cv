// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary Search",
  pattern: "Rotated search with duplicates",
  templateName: "rotated-search-duplicates",
  title: "Search Rotated Array II",
  similarProblems: [
    { number: 33, title: "Search in Rotated Sorted Array", relation: 'similar_to', pattern: "rotated search with duplicates" },
    { number: 153, title: "Find Minimum in Rotated Sorted Array", relation: 'similar_to', pattern: "rotated search with duplicates" },
    { number: 154, title: "Find Minimum in Rotated Sorted Array II", relation: 'similar_to', pattern: "rotated search with duplicates" },
  ],
  code: python,
  commonChanges: [
    { name: "Distinct values", text: "With no duplicates the shrink step is not needed." },
    { name: "Find the minimum", text: "Use the same comparisons to locate the rotation point." },
  ],
  patterns: [
    { name: "Equal ends", text: "When both ends equal the middle, move both ends in by one." },
    { name: "Sorted half", text: "Otherwise decide which half is sorted and test whether the target is in it." },
  ],
};
