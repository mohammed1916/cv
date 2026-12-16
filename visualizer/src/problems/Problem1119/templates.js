// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "Filter characters",
  templateName: "problem1119-filter-characters",
  title: "Remove vowels from a string",
  similarProblems: [
    { number: 345, title: "Reverse Vowels of a String", relation: 'similar_to', pattern: "vowel detection" },
    { number: 709, title: "To Lower Case", relation: 'similar_to', pattern: "character mapping" },
  ],
  code: python,
  commonChanges: [
    { name: "Set", text: "Change the set of removed characters." },
    { name: "Case", text: "Add uppercase vowels if allowed." },
  ],
  patterns: [
    { name: "Filter", text: "Keep characters not in the vowel set." },
    { name: "Join", text: "Join the kept characters into a string." },
  ],
};
