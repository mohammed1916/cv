// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1027, title: "Longest Arithmetic Subsequence", relation: 'similar_to', pattern: "dp over pairs of indices" },
  { number: 300, title: "Longest Increasing Subsequence", relation: 'similar_to', pattern: "longest chain with an ordering rule" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Chain over ending pairs",
  templateName: "length-of-longest-fibonacci-subsequence",
  title: "Length of Longest Fibonacci Subsequence",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Previous term", text: "The previous term is the difference of the pair." },
    { name: "Lookup", text: "Use a value-to-index map for the previous term." },
  ],
  patterns: [
    { name: "Pair state", text: "The state is the last two indices." },
    { name: "Length at least three", text: "Return 0 when no chain reaches length 3." },
  ],
};
