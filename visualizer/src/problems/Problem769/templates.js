// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: max equals index.
import { python } from './algorithm'

const SIMILAR = [
  { number: 768, title: "Max Chunks To Make Sorted II", relation: 'similar_to', pattern: "same max equals index idea" },
  { number: 55, title: "Jump Game", relation: 'similar_to', pattern: "same max equals index idea" },
];

export const template = {
  category: "Greedy",
  pattern: "Max equals index",
  templateName: "prefix-max-cut",
  title: "Max Chunks To Make Sorted",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Permutation", text: "The index test works only for permutations." },
    { name: "General array", text: "Use the stack approach instead." },
  ],
  patterns: [
    { name: "Prefix maximum", text: "Keep the largest value seen." },
    { name: "Cut condition", text: "Maximum equals the index." },
  ],
};
