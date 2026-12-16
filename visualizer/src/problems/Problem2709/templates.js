// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 952, title: "Largest Component Size by Common Factor", relation: 'similar_to', pattern: "connect values by shared factors" },
  { number: 1998, title: "GCD Sort of an Array", relation: 'similar_to', pattern: "connect values by shared factors" },
  { number: 1722, title: "Minimize Hamming Distance After Swap Operations", relation: 'similar_to', pattern: "union-find groups" },
];

export const template = {
  category: "Union-find",
  pattern: "Union indices through prime factors",
  templateName: "greatest-common-divisor-traversal",
  title: "Greatest Common Divisor Traversal",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Union by prime", text: "Use the prime itself as a hub node." },
    { name: "Ones", text: "A value of one never connects to anything." },
  ],
  patterns: [
    { name: "Factor", text: "Break each value into its prime factors." },
    { name: "Union", text: "Join the index with each prime and check for a single component." },
  ],
};
