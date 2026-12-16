// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String scan",
  pattern: "Check each start",
  templateName: "problem1065-check-each-start",
  title: "Index pairs of a string",
  similarProblems: [
    { number: 28, title: "Find the Index of the First Occurrence in a String", relation: 'similar_to', pattern: "match a pattern at each start" },
    { number: 1023, title: "Camelcase Matching", relation: 'similar_to', pattern: "match several patterns against one text" },
  ],
  code: python,
  commonChanges: [
    { name: "Many words", text: "Use a trie when the word list is long." },
    { name: "Overlap", text: "Do not skip positions after a match." },
  ],
  patterns: [
    { name: "Brute force check", text: "Try each start with each word." },
    { name: "Sorted output", text: "Collect pairs in start-then-end order." },
  ],
};
