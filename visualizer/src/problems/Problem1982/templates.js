// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Peel off the smallest difference and split the sums.
import { python } from './algorithm';

const SIMILAR = [
  { number: 78, title: "Subsets", relation: 'similar_to', pattern: "all subsets" },
  { number: 90, title: "Subsets II", relation: 'similar_to', pattern: "subsets with duplicates" },
];

export const template = {
  category: "Combinatorics",
  pattern: "Split sums by smallest gap",
  templateName: "subset-sum-peel",
  title: "Recover an array from subset sums",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Signs", text: "Handle negatives by shifting the sums." },
    { name: "Count only", text: "Count arrays instead of building one." },
  ],
  patterns: [
    { name: "Smallest gap", text: "The two smallest sums reveal a value." },
    { name: "Halve each round", text: "Each value halves the multiset." },
  ],
};
