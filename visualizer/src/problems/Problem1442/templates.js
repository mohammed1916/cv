// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Equal prefix values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1310, title: "XOR Queries of a Subarray", relation: 'similar_to', pattern: "prefix XOR for range queries" },
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "a map of prefix values" },
  { number: 1738, title: "Find Kth Largest XOR Coordinate Value", relation: 'similar_to', pattern: "prefix XOR in two dimensions" },
];

export const template = {
  category: "Prefix XOR",
  pattern: "Equal prefix values",
  templateName: "prefix-xor-equal",
  title: "Count Triplets That Can Form Two Arrays of Equal XOR",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Hash map speed", text: "Count equal prefixes in a map instead of the double loop." },
    { name: "Sum version", text: "Use a prefix sum with a target in place of XOR." },
  ],
  patterns: [
    { name: "XOR cancels", text: "Equal prefixes mean the range XOR is zero." },
    { name: "Count splits", text: "Each pair of equal prefixes adds one split per middle index." },
  ],
};
