// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Repeat and search.
import { python } from './algorithm';

const SIMILAR = [
  { number: 28, title: "Find the Index of the First Occurrence in a String", relation: 'similar_to', pattern: "substring search" },
  { number: 686, title: "Repeated String Match", relation: 'similar_to', pattern: "repeat a word until it contains another" },
];

export const template = {
  category: "String",
  pattern: "Repeat and search",
  templateName: 'problem1668-main',
  title: "Maximum Repeating Substring",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Search method", text: "Replace the in test with KMP or a rolling hash for speed." },
    { name: "Stop rule", text: "Stop at the first k that fails." },
  ],
  patterns: [
    { name: "Grow the pattern", text: "Multiply and search again." },
    { name: "Monotone repeats", text: "If k fits then k - 1 fits." },
  ],
};
