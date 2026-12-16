// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1027, title: "Longest Arithmetic Subsequence", relation: 'similar_to', pattern: "dp over pairs of earlier values" },
  { number: 873, title: "Length of Longest Fibonacci Subsequence", relation: 'similar_to', pattern: "chain over pairs" },
  { number: 368, title: "Largest Divisible Subset", relation: 'similar_to', pattern: "dp over divisibility" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Count by sorted factors",
  templateName: "binary-trees-with-factors",
  title: "Binary Trees With Factors",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count or length", text: "Sum counts here; take a max for longest-chain versions." },
    { name: "Modulus", text: "Reduce each addition modulo 10^9 + 7." },
  ],
  patterns: [
    { name: "Sort first", text: "Smaller values can only be children of larger ones." },
    { name: "Index map", text: "Look up the other factor in a map instead of scanning." },
  ],
};
