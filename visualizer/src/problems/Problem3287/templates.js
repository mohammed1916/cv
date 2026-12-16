// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 898, title: "Bitwise ORs of Subarrays", relation: "similar_to", pattern: "distinct OR values built from prefixes" },
  { number: 3171, title: "Find Subarray With Bitwise OR Closest to K", relation: "similar_to", pattern: "OR values kept in a small set" },
];

export const template = {
  category: "Array",
  pattern: "Dynamic programming over OR values",
  templateName: "find-the-maximum-sequence-value-of-array",
  title: "Find the Maximum Sequence Value of Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Sequence size", text: "Change k, the number of picks on each side of the split." },
    { name: "Operator", text: "Change the combine operator on either side." },
    { name: "Small values", text: "The small value limit makes a set of reachable OR values small enough to store." },
  ],
  patterns: [
    { name: "Prefix reach", text: "For every prefix, the set of OR values of k items." },
    { name: "Suffix reach", text: "Do the same for every suffix." },
    { name: "Split point", text: "Combine the two sides with XOR at each split and keep the maximum." },
  ],
};
