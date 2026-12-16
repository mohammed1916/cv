// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary Search",
  pattern: "Lower bound",
  templateName: "lower-bound-search",
  title: "Search Insert Position",
  similarProblems: [
    { number: 34, title: "Find First and Last Position of Element in Sorted Array", relation: 'similar_to', pattern: "lower bound" },
    { number: 704, title: "Binary Search", relation: 'similar_to', pattern: "lower bound" },
    { number: 278, title: "First Bad Version", relation: 'similar_to', pattern: "lower bound" },
  ],
  code: python,
  commonChanges: [
    { name: "Duplicates", text: "Return the first position of a repeated value by keeping the left half on equality." },
    { name: "Descending order", text: "Flip the comparison for an array sorted from large to small." },
  ],
  patterns: [
    { name: "Half-open range", text: "Keep low and high so the answer is always inside the range." },
    { name: "Boundary result", text: "When the loop ends, low is the insertion position." },
  ],
};
