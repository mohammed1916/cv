// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Parity mask with earliest index.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1371, title: "Find the Longest Substring Containing Vowels in Even Counts", relation: 'similar_to', pattern: "a parity mask over prefixes" },
  { number: 266, title: "Palindrome Permutation", relation: 'similar_to', pattern: "at most one letter with an odd count" },
  { number: 409, title: "Longest Palindrome", relation: 'similar_to', pattern: "using letter counts for a palindrome" },
];

export const template = {
  category: "Bit manipulation",
  pattern: "Parity mask with earliest index",
  templateName: "parity-mask",
  title: "Find Longest Awesome Substring",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Letters", text: "Use a larger mask for letters." },
    { name: "Count only", text: "Count such substrings instead of the longest." },
  ],
  patterns: [
    { name: "Flip a bit", text: "Each digit toggles one bit of the mask." },
    { name: "Earliest index", text: "The first time a mask appears gives the longest slice." },
  ],
};
