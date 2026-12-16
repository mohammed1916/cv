// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Scan and replace tokens.
import { python } from './algorithm';

const SIMILAR = [
  { number: 8, title: "String to Integer (atoi)", relation: "similar_to", pattern: "parse text character by character" },
  { number: 394, title: "Decode String", relation: "similar_to", pattern: "expand coded segments" },
  { number: 722, title: "Remove Comments", relation: "similar_to", pattern: "recognize tokens in text" },
];

export const template = {
  category: "String Parsing",
  pattern: "Scan and replace tokens",
  templateName: "scan-and-replace-tokens",
  title: "HTML Entity Parser",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Table", text: "Change the entities in the map." },
    { name: "Order", text: "Replace the ampersand code last." },
  ],
  patterns: [
    { name: "Longest match", text: "Test the longest entity first." },
    { name: "Single pass", text: "Build the output while scanning." },
  ],
};
