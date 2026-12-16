// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 647, title: "Palindromic Substrings", relation: "similar_to", pattern: "test strings for palindromes" },
  { number: 5, title: "Longest Palindromic Substring", relation: "similar_to", pattern: "palindrome check around centres" },
];

export const template = {
  category: "Tree",
  pattern: "Rebuild each node's string",
  templateName: "check-if-dfs-strings-are-palindromes",
  title: "Check if DFS Strings Are Palindromes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Faster test", text: "Build one long string in DFS order and use Manacher to answer each node quickly." },
    { name: "Order of children", text: "The children are visited in order of index." },
    { name: "Single node", text: "A one-letter string is always a palindrome." },
  ],
  patterns: [
    { name: "Rebuild per node", text: "Do a DFS from each node and join the letters in post-order." },
    { name: "Palindrome test", text: "Compare the string with its reverse." },
  ],
};
