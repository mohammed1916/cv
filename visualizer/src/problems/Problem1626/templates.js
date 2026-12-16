// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Sort then weighted LIS.
import { python } from './algorithm';

const SIMILAR = [
  { number: 300, title: "Longest Increasing Subsequence", relation: 'similar_to', pattern: "extend the best chain ending earlier" },
  { number: 354, title: "Russian Doll Envelopes", relation: 'similar_to', pattern: "sort on one key, chain on the other" },
];

export const template = {
  category: "Dynamic Programming",
  pattern: "Sort then weighted LIS",
  templateName: 'problem1626-main',
  title: "Best Team With No Conflicts",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Chain value", text: "Sum scores instead of counting items to turn a plain LIS into a weighted one." },
    { name: "Tie order", text: "Sort ties by score so equal ages can chain freely." },
  ],
  patterns: [
    { name: "Sort then DP", text: "Sorting by one attribute removes one constraint so only the other needs checking." },
    { name: "Best ending at i", text: "dp[i] is the best team whose last player is i." },
  ],
};
