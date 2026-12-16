// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 3201, title: "Find the Maximum Length of Valid Subsequence I", relation: "similar_to", pattern: "same idea with a fixed modulus of two" },
  { number: 1027, title: "Longest Arithmetic Subsequence", relation: "similar_to", pattern: "dp keyed by the previous value and a difference class" },
];

export const template = {
  category: 'Array',
  pattern: 'Dynamic programming on remainders',
  templateName: 'approach-dynamic-programming-on-remainders',
  title: 'Find the Maximum Length of Valid Subsequence II',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: "Modulus", text: "Change k to the modulus in the statement; the table has k remainder classes." },
    { name: "Fixed target", text: "For a fixed pair-sum remainder, the state needs only the last remainder." },
    { name: "Return the sequence", text: "Store parents to rebuild the chosen elements." },
  ],
  patterns: [
    { name: "Table by remainders", text: "dp[x][y] is the best length ending with remainder y whose neighbour sum is x." },
    { name: "Try every sum class", text: "Run over each possible pair-sum remainder and keep the best." },
    { name: "Single element", text: "Every element alone forms a valid subsequence of length one." },
  ],
};
