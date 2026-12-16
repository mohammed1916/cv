// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Binary search",
  pattern: "Pair alignment search",
  templateName: "pair-alignment-search",
  title: "Single Element in a Sorted Array",
  similarProblems: [
    { number: 704, title: "Binary Search", relation: 'similar_to', pattern: "pair alignment search" },
    { number: 33, title: "Search in Rotated Sorted Array", relation: 'similar_to', pattern: "pair alignment search" },
    { number: 136, title: "Single Number", relation: 'similar_to', pattern: "pair alignment search" },
  ],
  code: python,
  commonChanges: [
    { name: "Not sorted", text: "Use xor of all values when sorting is not guaranteed." },
    { name: "Search target", text: "Search by pair alignment, not by value." },
  ],
  patterns: [
    { name: "Index parity", text: "Before the single, a pair starts at an even index." },
    { name: "Halve the range", text: "Keep the half where the alignment breaks." },
  ],
};
