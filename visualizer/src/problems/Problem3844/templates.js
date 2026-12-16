import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Two Pointers",
  pattern: "Palindrome with one skip",
  templateName: "approach-two-pointers-on-each-substring",
  title: "Longest Almost-Palindromic Substring",
  similarProblems: [
    { number: 680, title: "Valid Palindrome II", relation: "similar_to", pattern: "check a palindrome allowing one deletion" },
    { number: 5, title: "Longest Palindromic Substring", relation: "similar_to", pattern: "expand around centres or compare ends" },
    { number: 647, title: "Palindromic Substrings", relation: "similar_to", pattern: "count or enumerate palindromic substrings" },
  ],
  code: python,
  commonChanges: [
    { name: "Exactly zero deletions", text: "Drop the skip and this becomes the longest palindromic substring." },
    { name: "Up to k deletions", text: "Track the mismatches seen so far with a small DP or counter." },
    { name: "Return the substring", text: "Store the start and length of the best window instead of only its length." },
  ],
  patterns: [
    { name: "One mismatch allowed", text: "Walk inward from both ends; the first mismatch tries deleting either end and then must match fully." },
    { name: "Check all windows", text: "Try every window and keep the longest that qualifies." },
  ],
};
