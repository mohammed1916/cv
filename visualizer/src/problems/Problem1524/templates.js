// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count of prefix parities.
import { python } from './algorithm';

const SIMILAR = [
  { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "a map of prefix sums" },
  { number: 974, title: "Subarray Sums Divisible by K", relation: 'similar_to', pattern: "prefix remainders" },
  { number: 525, title: "Contiguous Array", relation: 'similar_to', pattern: "a balance tracked by prefix" },
];

export const template = {
  category: "Prefix sum",
  pattern: "Count of prefix parities",
  templateName: "prefix-parity",
  title: "Number of Sub-arrays With Odd Sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Even sum", text: "Add the same-parity count instead." },
    { name: "Other modulus", text: "Track remainders modulo a number other than two." },
  ],
  patterns: [
    { name: "Two counters", text: "Keep the counts of even and odd prefixes." },
    { name: "Opposite parity", text: "An odd range has prefixes of opposite parity." },
  ],
};
