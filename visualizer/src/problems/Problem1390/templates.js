// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Test up to the square root.
import { python } from './algorithm';

const SIMILAR = [
  { number: 507, title: "Perfect Number", relation: "similar_to", pattern: "sum divisors using pairs" },
  { number: 1492, title: "The kth Factor of n", relation: "similar_to", pattern: "enumerate divisor pairs" },
  { number: 204, title: "Count Primes", relation: "similar_to", pattern: "number theory with divisibility" },
];

export const template = {
  category: "Divisor Search",
  pattern: "Test up to the square root",
  templateName: "test-up-to-the-square-root",
  title: "Four Divisors",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count", text: "Require another number of divisors." },
    { name: "Sum", text: "Return the list of divisors instead." },
  ],
  patterns: [
    { name: "Pairs", text: "Each divisor under the root has a partner above." },
    { name: "Early stop", text: "Quit once the count exceeds four." },
  ],
};
