// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 9, title: "Palindrome Number", relation: 'similar_to', pattern: "mirror and compare digits" },
  { number: 564, title: "Find the Closest Palindrome", relation: 'similar_to', pattern: "build palindromes from a half" },
  { number: 906, title: "Super Palindromes", relation: 'similar_to', pattern: "generate palindromes from halves" },
];

export const template = {
  category: "Math",
  pattern: "Rank into the first half and mirror it",
  templateName: "find-palindrome-with-fixed-length",
  title: "Find Palindrome With Fixed Length",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Odd length", text: "For odd lengths, mirror without repeating the middle digit." },
    { name: "Larger ranks", text: "Return -1 when the rank is more than the count of halves." },
  ],
  patterns: [
    { name: "Half base", text: "Start the half at the smallest number with that many digits." },
    { name: "Mirror", text: "Reverse the half and append it, skipping the middle for odd lengths." },
  ],
};
