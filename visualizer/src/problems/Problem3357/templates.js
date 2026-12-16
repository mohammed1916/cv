import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Array",
  pattern: "Array approach",
  templateName: "minimize-the-maximum-adjacent-element-difference",
  title: "Minimize the Maximum Adjacent Element Difference",
  similarProblems: [
    { number: 2616, title: 'Minimize the Maximum Difference of Pairs', relation: 'similar_to', pattern: 'binary search on the largest allowed difference' },
    { number: 410, title: 'Split Array Largest Sum', relation: 'similar_to', pattern: 'minimise a maximum with a feasibility test' },
  ],
  code: python,
  commonChanges: [
    { name: 'Single fill value', text: 'If only one value may fill every gap, test the midpoint of the extreme neighbours; no pair search is needed.' },
    { name: 'Pair of values', text: 'With two values, the best pair comes from the smallest and largest neighbours of the gaps, tested by binary search.' },
    { name: 'Gap runs', text: 'A run of several missing entries needs the two values to bridge both ends of the run.' },
  ],
  patterns: [{ name: "Minimize the Maximum Adjacent Element Difference", text: "Some array entries are missing and marked -1. Pick one pair of positive integers, fill each gap with either of them, and return the smallest achievable value for the largest absolute difference between neighbors." }],
};
