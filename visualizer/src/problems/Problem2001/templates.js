// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Reduce each ratio and count equal ones.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1128, title: "Number of Equivalent Domino Pairs", relation: 'similar_to', pattern: "pair counting through keys" },
  { number: 447, title: "Number of Boomerangs", relation: 'similar_to', pattern: "counts matching keys" },
];

export const template = {
  category: "Hashing",
  pattern: "Reduced ratio keys",
  templateName: "ratio-key-count",
  title: "Interchangeable rectangle pairs",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Ratio form", text: "Use a reduced fraction as the key." },
    { name: "Triples", text: "Count triples with a combination formula." },
  ],
  patterns: [
    { name: "Reduce by gcd", text: "Equal ratios give the same key." },
    { name: "Pairs from counts", text: "n choose two per key." },
  ],
};
