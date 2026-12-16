// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the words that start with a given prefix.
import { python } from './algorithm';

const SIMILAR = [
  { number: 14, title: "Longest Common Prefix", relation: 'similar_to', pattern: "compare prefixes" },
  { number: 208, title: "Implement Trie (Prefix Tree)", relation: 'similar_to', pattern: "prefix lookup" },
  { number: 1455, title: "Check If a Word Occurs As a Prefix of Any Word in a Sentence", relation: 'similar_to', pattern: "prefix match" },
];

export const template = {
  category: "String",
  pattern: "Prefix compare",
  templateName: "prefix-compare",
  title: "Counting Words With a Given Prefix",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Suffix", text: "Compare from the end." },
    { name: "Many queries", text: "Build a trie once." },
  ],
  patterns: [
    { name: "Slice compare", text: "Test word.startsWith(pref)." },
    { name: "Count matches", text: "Increase a counter per match." },
  ],
};
