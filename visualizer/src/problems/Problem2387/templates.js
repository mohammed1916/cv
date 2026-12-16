// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Binary search on value",
  templateName: "median-of-a-row-wise-sorted-matrix",
  title: "Median of a Row Wise Sorted Matrix",
  similarProblems: [
    { number: 378, title: "Kth Smallest Element in a Sorted Matrix", relation: "similar_to", pattern: "binary search on the value with a count per row" },
    { number: 668, title: "Kth Smallest Number in Multiplication Table", relation: "similar_to", pattern: "count values at most mid, then adjust" },
    { number: 4, title: "Median of Two Sorted Arrays", relation: "similar_to", pattern: "find the median by counting" },
  ],
  code: python,
  commonChanges: [
    { name: "Other order statistic", text: "Replace the median target with any kth index." },
    { name: "Row counts", text: "Use binary search in each row to count values at most mid." },
  ],
  patterns: [
    { name: "Search on value", text: "Search the value range, not the positions." },
    { name: "Median rank", text: "The median is the smallest value with at least half plus one elements at most it." },
  ],
};
