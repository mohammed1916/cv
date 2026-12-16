// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1358, title: "Number of Substrings Containing All Three Characters", relation: "similar_to", pattern: "window that must contain every required letter" },
  { number: 3306, title: "Count of Substrings Containing Every Vowel and K Consonants II", relation: "similar_to", pattern: "same rule with larger input" },
];

export const template = {
  category: "Sliding Window",
  pattern: "Count windows with every vowel and k consonants",
  templateName: "window-vowels-and-consonants",
  title: "Count of Substrings Containing Every Vowel and K Consonants I",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Consonant count", text: "Change k to the consonant count in the statement." },
    { name: "Larger input", text: "Use a window with an \"at least k\" count minus an \"at least k+1\" count." },
    { name: "Letter set", text: "Change the set of required letters." },
  ],
  patterns: [
    { name: "Grow the end", text: "Extend the end and stop once consonants exceed k." },
    { name: "Count at match", text: "A window counts when all five vowels are seen and the consonant count is exactly k." },
  ],
};
