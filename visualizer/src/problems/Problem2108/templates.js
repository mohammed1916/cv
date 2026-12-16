// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Return the first word in order that reads the same forwards and backwards.
import { python } from './algorithm';

const SIMILAR = [
  { number: 125, title: "Valid Palindrome", relation: 'similar_to', pattern: "compare mirrored positions" },
  { number: 9, title: "Palindrome Number", relation: 'similar_to', pattern: "mirror comparison" },
  { number: 680, title: "Valid Palindrome II", relation: 'similar_to', pattern: "palindrome check with one skip" },
];

export const template = {
  category: "Two pointers",
  pattern: "Compare ends inward",
  templateName: "palindrome-check",
  title: "Find First Palindromic String in the Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count them all", text: "Keep scanning and count instead of stopping." },
    { name: "Ignore characters", text: "Skip characters that are not letters before comparing." },
  ],
  patterns: [
    { name: "Mirror compare", text: "Compare position i with the position from the end." },
    { name: "Early exit", text: "Return as soon as the first match is found." },
  ],
};
