import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'String',
  pattern: 'Prefix letter counts per query',
  templateName: 'problem2983-main',
  title: 'Palindrome Rearrangement Queries',
  similarProblems: [
    { number: 1177, title: "Can Make Palindrome from Substring", relation: "similar_to", pattern: "palindrome queries by letter counts" },
    { number: 266, title: "Palindrome Permutation", relation: "similar_to", pattern: "rearrange letters into a palindrome" },
  ],
  code: python,
  commonChanges: [
    { name: "Whole range rearrange", text: "If any range can be rearranged, the check becomes comparing counts of the full halves." },
    { name: "Offline queries", text: "Use prefix counts per letter to read counts of any range in constant time." },
  ],
  patterns: [
    { name: "Prefix letter counts per query", text: "Use prefix counts for each letter to check whether the mismatched parts of each half can be matched." },
    { name: "Mirror halves", text: "Pair each left-half index with its mirror in the right half." },
    { name: "Fixed outside", text: "Characters outside both ranges must already match their mirror." },
  ],
};
