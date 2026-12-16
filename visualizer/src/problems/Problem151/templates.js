// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 186, title: "Reverse Words in a String II", relation: "similar_to", pattern: "reverse words in place" },
  { number: 557, title: "Reverse Words in a String III", relation: "similar_to", pattern: "reverse letters inside each word" },
  { number: 344, title: "Reverse String", relation: "similar_to", pattern: "two pointers swapping ends" },
];

export const template = {
  category: "String processing",
  pattern: "Scan words from the back",
  templateName: "reverse-words",
  title: "Reverse Words in a String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "In place", text: "Reverse the whole string, then reverse each word." },
    { name: "Keep spaces", text: "Split on a single space to keep empty tokens and repeated spacing." },
  ],
  patterns: [
    { name: "Split and reverse", text: "Split on whitespace, reverse the list, and join." },
    { name: "Double reverse", text: "Reverse everything, then reverse each word to restore its letters." },
  ],
};
