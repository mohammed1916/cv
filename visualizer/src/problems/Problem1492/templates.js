// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Divisor enumeration.
import { python } from './algorithm';

const SIMILAR = [
  { number: 507, title: "Perfect Number", relation: 'similar_to', pattern: "enumerating divisors" },
  { number: 204, title: "Count Primes", relation: 'similar_to', pattern: "divisibility tests" },
  { number: 1952, title: "Three Divisors", relation: 'similar_to', pattern: "counting divisors of a number" },
];

export const template = {
  category: "Math",
  pattern: "Divisor enumeration",
  templateName: "divisor-scan",
  title: "The kth Factor of n",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Pairs to root", text: "Search up to the square root and use the pairs." },
    { name: "Sum of divisors", text: "Add the divisors instead of counting." },
  ],
  patterns: [
    { name: "Remainder test", text: "A number divides n when the remainder is zero." },
    { name: "Count to k", text: "Stop as soon as the count reaches k." },
  ],
};
