// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Triple loop with filters.
import { python } from './algorithm';

const SIMILAR = [
  { number: 15, title: "3Sum", relation: 'similar_to', pattern: "three indices with a rule" },
  { number: 16, title: "3Sum Closest", relation: 'similar_to', pattern: "three indices tested against a target" },
];

export const template = {
  category: "Brute force",
  pattern: "Triple loop with filters",
  templateName: "triple-loop-filter",
  title: "Count Good Triplets",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Prefix counts", text: "Count values in a range with a prefix table to avoid the third loop." },
    { name: "Four values", text: "Add a loop and a fourth limit." },
  ],
  patterns: [
    { name: "Three nested loops", text: "Choose i, j, k in increasing order." },
    { name: "Test limits", text: "Check each absolute difference against its limit." },
  ],
};
