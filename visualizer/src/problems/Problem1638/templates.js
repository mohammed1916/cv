// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Aligned expansion.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1143, title: "Longest Common Subsequence", relation: 'similar_to', pattern: "compare two strings position by position" },
  { number: 718, title: "Maximum Length of Repeated Subarray", relation: 'similar_to', pattern: "aligned diagonal comparisons" },
];

export const template = {
  category: "String",
  pattern: "Aligned expansion",
  templateName: 'problem1638-main',
  title: "Count Substrings That Differ by One Character",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Mismatch budget", text: "Change the allowed mismatch count from one to k." },
    { name: "Pair counting", text: "Count only mismatches at the middle for faster variants." },
  ],
  patterns: [
    { name: "Diagonal alignment", text: "Fix a start in each string and move together." },
    { name: "Early stop", text: "Stop when mismatches exceed the budget." },
  ],
};
