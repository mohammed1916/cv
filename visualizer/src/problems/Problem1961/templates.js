// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Append one word at a time and compare with the target.
import { python } from './algorithm';

const SIMILAR = [
  { number: 14, title: "Longest Common Prefix", relation: 'similar_to', pattern: "prefix comparison" },
  { number: 1455, title: "Check If a Word Occurs As a Prefix of Any Word in a Sentence", relation: 'similar_to', pattern: "prefix checks over a list" },
];

export const template = {
  category: "String matching",
  pattern: "Grow a prefix and compare",
  templateName: "prefix-concat-check",
  title: "Prefix made from words",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Any contiguous run", text: "Allow the join to start anywhere and test every start." },
    { name: "Return the count", text: "Return how many words were needed." },
  ],
  patterns: [
    { name: "Stop on mismatch", text: "A mismatch ends the search." },
    { name: "Length match", text: "The joined length must equal the target length." },
  ],
};
