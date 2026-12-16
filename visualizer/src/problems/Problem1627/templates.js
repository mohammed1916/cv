// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Union by multiples.
import { python } from './algorithm';

const SIMILAR = [
  { number: 547, title: "Number of Provinces", relation: 'similar_to', pattern: "union cities that are connected" },
  { number: 990, title: "Satisfiability of Equality Equations", relation: 'similar_to', pattern: "union equal pairs then check" },
];

export const template = {
  category: "Union Find",
  pattern: "Union by multiples",
  templateName: 'problem1627-main',
  title: "Graph Connectivity With Threshold",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Link rule", text: "Change the multiples loop to another relation, for example union numbers that differ by a divisor." },
    { name: "Query answer", text: "Compare find roots, or count components for a different question." },
  ],
  patterns: [
    { name: "Sieve style union", text: "Loop d upward and union every multiple of d with d." },
    { name: "Root comparison", text: "Two nodes are connected exactly when their roots match." },
  ],
};
