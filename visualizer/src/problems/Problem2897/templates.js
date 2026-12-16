import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "apply-operations-on-array-to-maximize-sum-of-squares",
  title: "Apply Operations on Array to Maximize Sum of Squares",
  similarProblems: [
    { number: 2275, title: "Largest Combination With Bitwise AND Greater Than Zero", relation: "similar_to", pattern: "count set bits per bit column" },
    { number: 2917, title: "Find the K-or of an Array", relation: "similar_to", pattern: "tally bits by column across the array" },
    { number: 2680, title: "Maximum OR", relation: "similar_to", pattern: "push bits into chosen numbers" },
  ],
  code: python,
  commonChanges: [
    { name: "Cube or other power", text: "If the score is not a square, the rule for which numbers should hold the bits changes, so recheck the greedy." },
    { name: "Fixed k", text: "If k changes, only the number of values built from the column counts changes." },
  ],
  patterns: [
    { name: "Apply Operations on Array to Maximize Sum of Squares", text: "Each bit can be moved between positions freely, so pack the bits into k numbers greedily, one bit column at a time." },
    { name: "Column counts", text: "Count how many numbers have each bit; operations can move bits but not change these counts." },
    { name: "Greedy build", text: "Build k numbers by giving each the highest remaining bits, so the large values get larger squares." },
  ],
};
