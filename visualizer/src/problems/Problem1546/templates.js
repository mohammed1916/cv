// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Prefix set with reset.
import { python } from './algorithm';

const SIMILAR = [
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "prefix sums as keys" },
  { number: 435, title: "Non-overlapping Intervals", relation: 'similar_to', pattern: "a greedy choice of disjoint ranges" },
  { number: 525, title: "Contiguous Array", relation: 'similar_to', pattern: "prefix values looked up in a map" },
];

export const template = {
  category: "Greedy",
  pattern: "Prefix set with reset",
  templateName: "prefix-set-reset",
  title: "Maximum Number of Non-Overlapping Subarrays With Sum Equals Target",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Longest ones", text: "Choose the longest subarray for the target." },
    { name: "Count all", text: "Count every overlapping subarray instead." },
  ],
  patterns: [
    { name: "Close early", text: "Taking the earliest end leaves the most room." },
    { name: "Reset after a hit", text: "Clear the set once a subarray is chosen." },
  ],
};
