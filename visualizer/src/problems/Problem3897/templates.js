import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Greedy",
  pattern: "Sort segments by joined value",
  templateName: "concat-order-compare",
  title: "Maximum value of concatenated binary segments",
  similarProblems: [
    { number: 179, title: "Largest Number", relation: "similar_to", pattern: "order pieces by which concatenation is larger" },
    { number: 402, title: "Remove K Digits", relation: "similar_to", pattern: "build the best number greedily" },
    { number: 1291, title: "Sequential Digits", relation: "similar_to", pattern: "numbers built from digit pieces" },
  ],
  code: python,
  commonChanges: [
    { name: "Minimum value", text: "Reverse the comparator to get the smallest joined number." },
    { name: "Decimal pieces", text: "Use a power of ten instead of a power of two for the shift." },
    { name: "No reordering", text: "If order is fixed, join the segments left to right." },
  ],
  patterns: [
    { name: "Pairwise comparator", text: "Segment a goes before b when a followed by b beats b followed by a." },
    { name: "Shift and add", text: "Build the total as (total shifted by the next length) plus the next value, modulo the prime." },
  ],
};
