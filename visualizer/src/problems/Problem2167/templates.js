// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Remove every car with illegal goods at the least total time, from either end or from the middle.
import { python } from './algorithm';

const SIMILAR = [
  { number: 238, title: "Product of Array Except Self", relation: 'similar_to', pattern: "prefix and suffix tables" },
  { number: 42, title: "Trapping Rain Water", relation: 'similar_to', pattern: "prefix and suffix maxima" },
  { number: 135, title: "Candy", relation: 'similar_to', pattern: "left and right passes" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Prefix and suffix costs",
  templateName: "prefix-suffix-cost",
  title: "Minimum Time to Remove All Cars Containing Illegal Goods",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different costs", text: "Change the three removal prices." },
    { name: "One side only", text: "Use only a prefix or a suffix." },
  ],
  patterns: [
    { name: "Prefix table", text: "Best cost to clear the first i cars." },
    { name: "Suffix combine", text: "Add the cost of clearing the rest from the end." },
  ],
};
