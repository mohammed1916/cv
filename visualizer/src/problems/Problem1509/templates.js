// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Trim ends of a sorted array.
import { python } from './algorithm';

const SIMILAR = [
  { number: 561, title: "Array Partition", relation: 'similar_to', pattern: "working on a sorted array" },
  { number: 1913, title: "Maximum Product Difference Between Two Pairs", relation: 'similar_to', pattern: "using the ends of a sorted array" },
];

export const template = {
  category: "Sorting",
  pattern: "Trim ends of a sorted array",
  templateName: "trim-sorted-ends",
  title: "Minimum Difference Between Largest and Smallest Value in Three Moves",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different moves", text: "Change the number of values you may remove." },
    { name: "Largest spread", text: "Maximise the spread instead." },
  ],
  patterns: [
    { name: "Sort, then trim", text: "Only the ends matter in a sorted array." },
    { name: "Try every split", text: "Test each way to divide the removals between the two ends." },
  ],
};
