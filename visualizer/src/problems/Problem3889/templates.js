import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Hash Table",
  pattern: "Mirror pairs of frequencies",
  templateName: "mirror-frequency-distance",
  title: "Mirror Frequency Distance",
  similarProblems: [
    { number: 242, title: "Valid Anagram", relation: "similar_to", pattern: "compare frequency counts" },
    { number: 1347, title: "Minimum Number of Steps to Make Two Strings Anagram", relation: "similar_to", pattern: "sum of frequency gaps" },
    { number: 383, title: "Ransom Note", relation: "similar_to", pattern: "frequency tables compared by character" },
  ],
  code: python,
  commonChanges: [
    { name: "Only letters", text: "Drop the digit mapping and mirror the alphabet alone." },
    { name: "Square the gap", text: "Sum squared gaps instead of absolute gaps if penalties grow faster." },
    { name: "Ignore case", text: "Lowercase the string first if capitals count as the same letter." },
  ],
  patterns: [
    { name: "Pair each character with its mirror", text: "Letter a pairs with z, b with y, digit 0 with 9, and so on." },
    { name: "Visit each pair once", text: "Use a set of sorted pairs so every pair adds its gap only one time." },
  ],
};
