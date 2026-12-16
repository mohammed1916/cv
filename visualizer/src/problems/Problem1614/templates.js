// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Depth counter.
import { python } from './algorithm';

const SIMILAR = [
  { number: 20, title: "Valid Parentheses", relation: 'similar_to', pattern: "matching brackets" },
  { number: 32, title: "Longest Valid Parentheses", relation: 'similar_to', pattern: "tracking balance over a string" },
  { number: 678, title: "Valid Parenthesis String", relation: 'similar_to', pattern: "a balance that rises and falls" },
];

export const template = {
  category: "Stack",
  pattern: "Depth counter",
  templateName: "paren-depth",
  title: "Maximum Nesting Depth of the Parentheses",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count pairs", text: "Count the matched pairs." },
    { name: "Other brackets", text: "Track several bracket types." },
  ],
  patterns: [
    { name: "Balance counter", text: "A running count replaces a stack." },
    { name: "Track the peak", text: "Update the maximum after each open." },
  ],
};
