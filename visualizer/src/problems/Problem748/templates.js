// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: letter counts.
import { python } from './algorithm'

const SIMILAR = [
  { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "same letter counts idea" },
  { number: 383, title: "Ransom Note", relation: 'similar_to', pattern: "same letter counts idea" },
];

export const template = {
  category: "Hashing",
  pattern: "Letter counts",
  templateName: "count-compare-words",
  title: "Shortest Completing Word",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Filtering", text: "Ignore digits and spaces in the plate." },
    { name: "Coverage", text: "Each needed letter must appear at least as often." },
  ],
  patterns: [
    { name: "Count array", text: "Use a 26 slot array." },
    { name: "Shortest wins", text: "Update the best only when strictly shorter." },
  ],
};
