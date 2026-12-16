// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count divisors up to the square root.
import { python } from './algorithm';

const SIMILAR = [
  { number: 204, title: "Count Primes", relation: 'similar_to', pattern: "primality tests" },
  { number: 507, title: "Perfect Number", relation: 'similar_to', pattern: "divisor sums" },
];

export const template = {
  category: "Number theory",
  pattern: "Divisor counting by square root",
  templateName: "divisor-count-sqrt",
  title: "Exactly three divisors",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other count", text: "Change the target divisor count, though only squares of primes give three." },
    { name: "Square root test", text: "Check that the number is a perfect square of a prime." },
  ],
  patterns: [
    { name: "Pairs of divisors", text: "Divisors come in pairs up to the square root." },
    { name: "Square case", text: "A perfect square counts its root once." },
  ],
};
