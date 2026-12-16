// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 47, title: "Permutations II", relation: "similar_to", pattern: "arrangements with repeated digits" },
  { number: 416, title: "Partition Equal Subset Sum", relation: "similar_to", pattern: "reach a target sum from a multiset" },
];

export const template = {
  category: 'Math',
  pattern: 'Count by digit counts',
  templateName: 'problem3343-main',
  title: 'Count Number of Balanced Permutations',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Repeated digits", text: "Divide by the factorial of each digit count to remove repeats." },
    { name: "Half sum", text: "The sum of digits must be even, and each half targets half of it." },
    { name: "Modulo", text: "Take every product modulo the stated number." },
  ],
  patterns: [
    { name: "Count by digit", text: "Work with how many of each digit exist, not the string itself." },
    { name: "Split by places", text: "Choose how many of each digit go to even and odd places so the sums match." },
  ],
};
