import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Hash Table",
  pattern: "Hash Table approach",
  templateName: "smallest-palindromic-rearrangement-i",
  title: "Smallest Palindromic Rearrangement I",
  similarProblems: [
    { number: 3518, title: 'Smallest Palindromic Rearrangement II', relation: 'similar_to', pattern: 'same rule with a rank query' },
    { number: 409, title: 'Longest Palindrome', relation: 'similar_to', pattern: 'count letters for pairs and a middle' },
  ],
  code: python,
  commonChanges: [
    { name: 'Largest palindrome', text: 'Sort the left half in descending order.' },
    { name: 'Impossible', text: 'If more than one letter has an odd count, no palindrome exists.' },
    { name: 'k-th result', text: 'The k-th palindrome needs multinomial counts.' },
  ],
  patterns: [{ name: "Smallest Palindromic Rearrangement I", text: "Place the smallest available letters in the left half in alphabetical order, put any odd-count letter in the middle, and mirror the left half." }],
};
