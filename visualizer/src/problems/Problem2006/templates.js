// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count each value and look up the other.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "map lookup for a partner" },
  { number: 532, title: "K-diff Pairs in an Array", relation: 'similar_to', pattern: "difference lookup" },
];

export const template = {
  category: "Hashing",
  pattern: "Frequency map pair lookup",
  templateName: "frequency-pair-lookup",
  title: "Pairs with difference k",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Unique pairs", text: "Count distinct pairs." },
    { name: "Sum k", text: "Switch to a sum rule." },
  ],
  patterns: [
    { name: "Count map", text: "Count each value." },
    { name: "Look up v plus k", text: "The partner is v plus k." },
  ],
};
