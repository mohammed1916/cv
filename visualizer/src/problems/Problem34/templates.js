// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary Search",
  pattern: "Left and right boundary search",
  templateName: "binary-search-edges",
  title: "Find First and Last Position",
  similarProblems: [
    { number: 35, title: "Search Insert Position", relation: 'similar_to', pattern: "left and right boundary search" },
    { number: 704, title: "Binary Search", relation: 'similar_to', pattern: "left and right boundary search" },
    { number: 278, title: "First Bad Version", relation: 'similar_to', pattern: "left and right boundary search" },
  ],
  code: python,
  commonChanges: [
    { name: "Count", text: "The count of a value is last minus first plus one." },
    { name: "Insert position", text: "The left edge alone is the insertion point." },
  ],
  patterns: [
    { name: "Lower bound", text: "Search for the first index not smaller than the target." },
    { name: "Upper bound", text: "Search for the first index larger than the target and step back one." },
  ],
};
