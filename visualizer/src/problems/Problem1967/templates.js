// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Check each pattern against the word.
import { python } from './algorithm';

const SIMILAR = [
  { number: 28, title: "Find the Index of the First Occurrence in a String", relation: 'similar_to', pattern: "substring search" },
  { number: 1455, title: "Check If a Word Occurs As a Prefix of Any Word in a Sentence", relation: 'similar_to', pattern: "pattern matching in a text" },
];

export const template = {
  category: "String search",
  pattern: "Substring test per pattern",
  templateName: "substring-count",
  title: "Patterns found as substrings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Positions", text: "Return the match positions instead." },
    { name: "Many patterns", text: "Use a trie or automaton for large pattern sets." },
  ],
  patterns: [
    { name: "Built-in search", text: "A substring test is enough for small input." },
    { name: "Count patterns, not matches", text: "A pattern counts once however often it appears." },
  ],
};
