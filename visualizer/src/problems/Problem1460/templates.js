// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Equal multisets.
import { python } from './algorithm';

const SIMILAR = [
  { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "two collections with the same counts" },
  { number: 49, title: "Group Anagrams", relation: 'similar_to', pattern: "sorted content as a key" },
  { number: 383, title: "Ransom Note", relation: 'similar_to', pattern: "comparing counts of values" },
];

export const template = {
  category: "Hash table",
  pattern: "Equal multisets",
  templateName: "equal-counts",
  title: "Make Two Arrays Equal by Reversing Subarrays",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Characters", text: "Run the same test on two strings." },
    { name: "Counts map", text: "Use a map of counts for linear time." },
  ],
  patterns: [
    { name: "Sort and compare", text: "Equal sorted arrays have equal counts." },
    { name: "Reversal is free", text: "Any reorder is reachable, so order does not matter." },
  ],
};
