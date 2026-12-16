// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sorted neighbour differences.
import { python } from './algorithm';

const SIMILAR = [
  { number: 896, title: "Monotonic Array", relation: 'similar_to', pattern: "checking neighbours in order" },
  { number: 217, title: "Contains Duplicate", relation: 'similar_to', pattern: "sorting to compare neighbours" },
];

export const template = {
  category: "Sorting",
  pattern: "Sorted neighbour differences",
  templateName: "sorted-differences",
  title: "Can Make Arithmetic Progression From Sequence",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Constant space", text: "Use the minimum, maximum and a set of values instead of a sort." },
    { name: "Subsequence", text: "Find the longest such subsequence instead." },
  ],
  patterns: [
    { name: "Sort first", text: "Order the values so a progression is visible." },
    { name: "One difference", text: "Compare each gap with the first gap." },
  ],
};
