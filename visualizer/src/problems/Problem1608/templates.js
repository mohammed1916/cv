// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Test candidates against counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 274, title: "H-Index", relation: 'similar_to', pattern: "sorted counts against a candidate" },
  { number: 275, title: "H-Index II", relation: 'similar_to', pattern: "a search over sorted counts" },
  { number: 704, title: "Binary Search", relation: 'similar_to', pattern: "search on a sorted array" },
];

export const template = {
  category: "Sorting",
  pattern: "Test candidates against counts",
  templateName: "candidate-count",
  title: "Special Array With X Elements Greater Than or Equal X",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Binary search", text: "Search for x over the sorted values." },
    { name: "Other threshold", text: "Change at least to greater than." },
  ],
  patterns: [
    { name: "Sort descending", text: "The index gives the count at least this large." },
    { name: "Test every x", text: "Try x from zero up to the array length." },
  ],
};
