// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Order by length then lexicographically and take the kth.
import { python } from './algorithm';

const SIMILAR = [
  { number: 215, title: "Kth Largest Element in an Array", relation: 'similar_to', pattern: "kth largest" },
  { number: 179, title: "Largest Number", relation: 'similar_to', pattern: "custom ordering of number strings" },
];

export const template = {
  category: "Sorting",
  pattern: "Custom comparator",
  templateName: "length-then-lex",
  title: "Kth largest number string",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Smallest", text: "Return the kth smallest by reversing the order." },
    { name: "Heap", text: "Keep a heap of size k." },
  ],
  patterns: [
    { name: "Length first", text: "A longer string is a larger number." },
    { name: "Lexicographic tie", text: "Equal lengths compare character by character." },
  ],
};
