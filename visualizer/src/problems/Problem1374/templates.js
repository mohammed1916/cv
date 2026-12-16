// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Build by a parity rule.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1328, title: "Break a Palindrome", relation: "similar_to", pattern: "construct a string with a small change" },
  { number: 767, title: "Reorganize String", relation: "similar_to", pattern: "build a string under a count rule" },
  { number: 1405, title: "Longest Happy String", relation: "similar_to", pattern: "build greedily within limits" },
];

export const template = {
  category: "Constructive",
  pattern: "Build by a parity rule",
  templateName: "build-by-a-parity-rule",
  title: "Generate a String With Characters That Have Odd Counts",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Letter count", text: "Allow more distinct letters." },
    { name: "Parity", text: "Require even counts instead of odd." },
  ],
  patterns: [
    { name: "Parity split", text: "Splitting n into odd parts fixes parity." },
    { name: "No search", text: "The answer is built directly." },
  ],
};
