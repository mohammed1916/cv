// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Half counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 345, title: "Reverse Vowels of a String", relation: 'similar_to', pattern: "vowel detection" },
  { number: 125, title: "Valid Palindrome", relation: 'similar_to', pattern: "compare halves" },
];

export const template = {
  category: "String",
  pattern: "Half counts",
  templateName: 'problem1704-main',
  title: "Determine if String Halves Are Alike",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Vowel set", text: "Change the set." },
    { name: "Halves", text: "Compare different splits." },
  ],
  patterns: [
    { name: "Midpoint split", text: "Use n divided by two." },
    { name: "Set membership", text: "Vowel check." },
  ],
};
