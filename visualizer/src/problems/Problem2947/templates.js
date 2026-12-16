import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Hash Table",
  pattern: "Enumerate substrings",
  templateName: "count-beautiful-substrings-i",
  title: "Count Beautiful Substrings I",
  similarProblems: [
    { number: 2949, title: "Count Beautiful Substrings II", relation: "variation_of", pattern: "same problem with larger input" },
    { number: 525, title: "Contiguous Array", relation: "similar_to", pattern: "balance of two counts as a prefix state" },
    { number: 1371, title: "Find the Longest Substring Containing Vowels in Even Counts", relation: "similar_to", pattern: "prefix state over vowels" },
  ],
  code: python,
  commonChanges: [
    { name: "Large input", text: "Use a prefix balance with a hash map keyed by balance and the index mod a derived value." },
    { name: "Other product rule", text: "Change the divisibility check on vowel times consonant count." },
  ],
  patterns: [
    { name: "Enumerate substrings", text: "For each start, extend the end and track vowel and consonant counts." },
    { name: "Vowel equals consonant", text: "A substring is balanced when vowel count equals consonant count." },
    { name: "Product divisible", text: "The product of the two counts must also be a multiple of k." },
  ],
};
