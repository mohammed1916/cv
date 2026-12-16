// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the distinct substrings in which every digit that appears occurs equally often.
import { python } from './algorithm';

const SIMILAR = [
  { number: 3, title: "Longest Substring Without Repeating Characters", relation: 'similar_to', pattern: "scan substrings by start" },
  { number: 1358, title: "Number of Substrings Containing All Three Characters", relation: 'similar_to', pattern: "count substrings with a condition" },
  { number: 76, title: "Minimum Window Substring", relation: 'similar_to', pattern: "window with letter counts" },
];

export const template = {
  category: "Sliding window",
  pattern: "Extend from every start",
  templateName: "extend-and-check",
  title: "Unique Substrings With Equal Digit Frequency",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Letters", text: "Use a 26-letter count table." },
    { name: "Longest only", text: "Track the longest valid substring." },
  ],
  patterns: [
    { name: "Count table", text: "Keep ten counters for the digits." },
    { name: "Set of seen texts", text: "Store each valid text in a set." },
  ],
};
