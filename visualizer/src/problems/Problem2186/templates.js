// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Find the fewest appended letters needed to make two strings anagrams.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1347, title: "Minimum Number of Steps to Make Two Strings Anagram", relation: 'similar_to', pattern: "compare letter counts" },
  { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "count letters" },
  { number: 49, title: "Group Anagrams", relation: 'similar_to', pattern: "canonical letter counts" },
];

export const template = {
  category: "Hash table",
  pattern: "Letter count difference",
  templateName: "count-difference",
  title: "Minimum Number of Steps to Make Two Strings Anagram II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Replace not append", text: "Count only the surplus on one side." },
    { name: "Case sensitive", text: "Use a larger table." },
  ],
  patterns: [
    { name: "Two tables", text: "Count both strings." },
    { name: "Sum of differences", text: "Add the absolute gap per letter." },
  ],
};
