// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Add each ring of apples and stop once the total is enough.
import { python } from './algorithm';

const SIMILAR = [
  { number: 69, title: "Sqrt(x)", relation: 'similar_to', pattern: "search for a number meeting a bound" },
  { number: 367, title: "Valid Perfect Square", relation: 'similar_to', pattern: "binary search on a number" },
];

export const template = {
  category: "Math and search",
  pattern: "Ring sum with search",
  templateName: "ring-sum-search",
  title: "Smallest garden for the apples",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different layout", text: "Change which cells hold apples and the ring total changes." },
    { name: "Search instead of loop", text: "Binary search the ring count using the closed-form total." },
  ],
  patterns: [
    { name: "Monotone total", text: "The apple total grows with each ring." },
    { name: "Closed form", text: "The total after n rings has a formula." },
  ],
};
