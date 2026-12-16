// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Count odd letters.
import { python } from './algorithm';

const SIMILAR = [
  { number: 409, title: "Longest Palindrome", relation: "similar_to", pattern: "use letter parity" },
  { number: 266, title: "Palindrome Permutation", relation: "similar_to", pattern: "at most one odd letter" },
  { number: 1328, title: "Break a Palindrome", relation: "similar_to", pattern: "palindrome structure" },
];

export const template = {
  category: "Parity Counting",
  pattern: "Count odd letters",
  templateName: "count-odd-letters",
  title: "Construct K Palindrome Strings",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Condition", text: "Require equal-sized parts instead." },
    { name: "Count", text: "Return the smallest k possible." },
  ],
  patterns: [
    { name: "Odd centres", text: "Each odd letter is a centre of a palindrome." },
    { name: "Bounds", text: "k is at least the odd count and at most the length." },
  ],
};
