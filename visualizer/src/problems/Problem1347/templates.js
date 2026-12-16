// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Compare two letter counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 242, title: "Valid Anagram", relation: "similar_to", pattern: "equal letter counts" },
  { number: 383, title: "Ransom Note", relation: "similar_to", pattern: "one count must cover another" },
  { number: 1657, title: "Determine if Two Strings Are Close", relation: "similar_to", pattern: "compare count profiles" },
];

export const template = {
  category: "Frequency Counting",
  pattern: "Compare two letter counts",
  templateName: "compare-two-letter-counts",
  title: "Minimum Number of Steps to Make Two Strings Anagram",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Which side", text: "Count surplus on one side only, since total surplus equals total deficit." },
    { name: "Alphabet", text: "Use a map instead of 26 slots for larger alphabets." },
  ],
  patterns: [
    { name: "Surplus equals deficit", text: "Equal length means the two sums match, so count one." },
    { name: "Fixed size array", text: "26 slots replace a map for lowercase letters." },
  ],
};
