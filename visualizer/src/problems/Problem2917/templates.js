import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "find-the-k-or-of-an-array",
  title: "Find the K-or of an Array",
  similarProblems: [
    { number: 2275, title: "Largest Combination With Bitwise AND Greater Than Zero", relation: "similar_to", pattern: "count set bits by column" },
    { number: 191, title: "Number of 1 Bits", relation: "prerequisite", pattern: "bit counting basics" },
    { number: 2897, title: "Apply Operations on Array to Maximize Sum of Squares", relation: "similar_to", pattern: "bit column counts across an array" },
  ],
  code: python,
  commonChanges: [
    { name: "Other threshold", text: "Change the at-least-k test to exactly k or a majority." },
    { name: "Wider numbers", text: "Loop over more bits if the values can be larger." },
  ],
  patterns: [
    { name: "Find the K-or of an Array", text: "Count how many numbers have each bit set and keep the bits that at least k numbers share." },
    { name: "Column count", text: "For each bit, count the numbers with that bit set; keep it if the count reaches k." },
    { name: "Build the answer", text: "OR the kept bits together into one result." },
  ],
};
