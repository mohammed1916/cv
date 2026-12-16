// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Make every k-spaced subsequence nondecreasing with as few changes as possible.
import { python } from './algorithm';

const SIMILAR = [
  { number: 300, title: "Longest Increasing Subsequence", relation: 'similar_to', pattern: "tails array with binary search" },
  { number: 673, title: "Number of Longest Increasing Subsequence", relation: 'similar_to', pattern: "longest subsequence variants" },
  { number: 354, title: "Russian Doll Envelopes", relation: 'similar_to', pattern: "sort then longest increasing subsequence" },
];

export const template = {
  category: "Binary search",
  pattern: "Longest nondecreasing subsequence per lane",
  templateName: "lis-per-lane",
  title: "Minimum Operations to Make the Array K-Increasing",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Strictly increasing", text: "Use the left bisect so equal values replace." },
    { name: "Fewer lanes", text: "Use k equal to one to treat the whole array as one lane." },
  ],
  patterns: [
    { name: "Split by remainder", text: "Indices with the same remainder form one lane." },
    { name: "Tails array", text: "Keep the smallest tail for each length." },
  ],
};
