// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Distinct windows in a set.
import { python } from './algorithm';

const SIMILAR = [
  { number: 187, title: "Repeated DNA Sequences", relation: 'similar_to', pattern: "windows of fixed length stored in a set" },
  { number: 1016, title: "Binary String With Substrings Representing 1 To N", relation: 'similar_to', pattern: "binary windows checked for coverage" },
];

export const template = {
  category: "Sliding window",
  pattern: "Distinct windows in a set",
  templateName: "distinct-windows",
  title: "Check If a String Contains All Binary Codes of Size K",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rolling mask", text: "Keep a bit mask and shift it for each new bit." },
    { name: "Different alphabet", text: "Use base 4 or more for other letters." },
  ],
  patterns: [
    { name: "Set of windows", text: "Add each window and count the size." },
    { name: "Count target", text: "The goal is a full set of codes." },
  ],
};
