// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Enumerate and dedupe.
import { python } from './algorithm';

const SIMILAR = [
  { number: 647, title: "Palindromic Substrings", relation: 'similar_to', pattern: "enumerate substrings" },
  { number: 1044, title: "Longest Duplicate Substring", relation: 'similar_to', pattern: "repeated substrings" },
];

export const template = {
  category: "String",
  pattern: "Enumerate and dedupe",
  templateName: 'problem1698-main',
  title: "Number of Distinct Substrings in a String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Faster", text: "Use a suffix array with LCP." },
    { name: "Limit", text: "Count only substrings up to a length." },
  ],
  patterns: [
    { name: "Set of substrings", text: "Store every distinct one." },
    { name: "Two loop enumeration", text: "Start and length." },
  ],
};
