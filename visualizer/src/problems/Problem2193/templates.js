// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Make a string a palindrome using the fewest adjacent swaps.
import { python } from './algorithm';

const SIMILAR = [
  { number: 680, title: "Valid Palindrome II", relation: 'similar_to', pattern: "two pointers on a palindrome" },
  { number: 1312, title: "Minimum Insertion Steps to Make a String Palindrome", relation: 'similar_to', pattern: "palindrome construction" },
  { number: 125, title: "Valid Palindrome", relation: 'similar_to', pattern: "mirror comparison" },
];

export const template = {
  category: "Greedy",
  pattern: "Two pointers with swaps",
  templateName: "pair-and-swap",
  title: "Minimum Number of Moves to Make Palindrome",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Any swap", text: "Count different swaps instead of adjacent ones." },
    { name: "Minimal edits", text: "Use edit distance." },
  ],
  patterns: [
    { name: "Outer pair", text: "Fix the left and right ends first." },
    { name: "Bring partner", text: "Swap the matching letter outward." },
  ],
};
