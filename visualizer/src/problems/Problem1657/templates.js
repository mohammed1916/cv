// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Compare frequency signatures.
import { python } from './algorithm';

const SIMILAR = [
  { number: 242, title: "Valid Anagram", relation: 'similar_to', pattern: "compare letter counts" },
  { number: 205, title: "Isomorphic Strings", relation: 'similar_to', pattern: "compare structure rather than letters" },
];

export const template = {
  category: "Hash Table",
  pattern: "Compare frequency signatures",
  templateName: 'problem1657-main',
  title: "Determine if Two Strings Are Close",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Condition", text: "Require the same letter set plus the same frequencies in any order." },
    { name: "Signature", text: "Sort the counts to get a canonical form." },
  ],
  patterns: [
    { name: "Frequency multiset", text: "Order does not matter, only counts do." },
    { name: "Letter set check", text: "Letters absent from one word cannot be created." },
  ],
};
