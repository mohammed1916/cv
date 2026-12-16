// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Cache steps, then sort.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1356, title: "Sort Integers by The Number of 1 Bits", relation: "similar_to", pattern: "sort by a computed key" },
  { number: 509, title: "Fibonacci Number", relation: "similar_to", pattern: "memoize earlier results" },
  { number: 70, title: "Climbing Stairs", relation: "similar_to", pattern: "reuse smaller answers" },
];

export const template = {
  category: "Memoized Sequence",
  pattern: "Cache steps, then sort",
  templateName: "cache-steps-then-sort",
  title: "Sort Integers by The Power Value",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Key", text: "Use another property as the sort key." },
    { name: "Cache", text: "A shared cache speeds all queries." },
  ],
  patterns: [
    { name: "Cache hits", text: "Paths often reach numbers already computed." },
    { name: "Stable tie-break", text: "The value breaks equal powers." },
  ],
};
