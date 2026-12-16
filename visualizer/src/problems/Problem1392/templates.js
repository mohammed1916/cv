// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Longest border by reuse.
import { python } from './algorithm';

const SIMILAR = [
  { number: 28, title: "Find the Index of First Occurrence in a String", relation: "similar_to", pattern: "KMP-style matching" },
  { number: 214, title: "Shortest Palindrome", relation: "similar_to", pattern: "prefix function on a combined string" },
  { number: 459, title: "Repeated Substring Pattern", relation: "similar_to", pattern: "border length gives the period" },
];

export const template = {
  category: "KMP Prefix Function",
  pattern: "Longest border by reuse",
  templateName: "longest-border-by-reuse",
  title: "Longest Happy Prefix",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Output", text: "Return the border length instead of the text." },
    { name: "Pattern", text: "Run it on pattern + separator + text for search." },
  ],
  patterns: [
    { name: "Failure links", text: "On mismatch, fall back to the next shorter border." },
    { name: "Linear time", text: "Each character is processed a constant amount." },
  ],
};
