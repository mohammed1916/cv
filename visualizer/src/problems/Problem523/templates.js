// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Prefix sums and hashing",
  pattern: "Prefix remainder map",
  templateName: "prefix-remainder-map",
  title: "Continuous Subarray Sum",
  similarProblems: [
    { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "prefix remainder map" },
    { number: 974, title: "Subarray Sums Divisible by K", relation: 'similar_to', pattern: "prefix remainder map" },
    { number: 525, title: "Contiguous Array", relation: 'similar_to', pattern: "prefix remainder map" },
  ],
  code: python,
  commonChanges: [
    { name: "Divisor", text: "Change the modulus and the remainder key changes." },
    { name: "Length rule", text: "Require the gap between repeats to be at least two." },
  ],
  patterns: [
    { name: "Equal remainders", text: "Two equal prefix remainders mean the sum between them is divisible." },
    { name: "Store first index", text: "Keep only the earliest index so the gap is as long as possible." },
  ],
};
