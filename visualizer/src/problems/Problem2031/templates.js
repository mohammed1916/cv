// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Track the running balance and count earlier smaller values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 525, title: "Contiguous Array", relation: 'similar_to', pattern: "balance of ones and zeros" },
  { number: 1124, title: "Longest Well-Performing Interval", relation: 'similar_to', pattern: "balance over intervals" },
];

export const template = {
  category: "Prefix sums",
  pattern: "Balance counting",
  templateName: "balance-prefix-count",
  title: "Subarrays with more ones",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Equal count", text: "Count equal balances." },
    { name: "Longest", text: "Find the longest." },
  ],
  patterns: [
    { name: "Plus one minus one", text: "Zeros subtract." },
    { name: "Earlier smaller", text: "Count prefixes lower." },
  ],
};
