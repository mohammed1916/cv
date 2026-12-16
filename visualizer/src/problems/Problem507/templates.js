// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Divisor pairs to the square root",
  templateName: "divisor-pairs-to-the-square-root",
  title: "Perfect Number",
  similarProblems: [
    { number: 204, title: "Count Primes", relation: 'similar_to', pattern: "divisor pairs to the square root" },
    { number: 263, title: "Ugly Number", relation: 'similar_to', pattern: "divisor pairs to the square root" },
  ],
  code: python,
  commonChanges: [
    { name: "Divisor sum", text: "Compare the sum with a multiple to test abundant or deficient numbers." },
    { name: "Search limit", text: "Only test divisors up to the square root." },
  ],
  patterns: [
    { name: "Pair divisors", text: "Each small divisor d gives the partner n divided by d." },
    { name: "Skip the number", text: "Exclude n itself from the sum." },
  ],
};
