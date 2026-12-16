// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Remainder counts.
import { python } from './algorithm';

const SIMILAR = [
  { number: 974, title: "Subarray Sums Divisible by K", relation: 'similar_to', pattern: "remainders modulo k" },
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "pairing a value with its complement" },
];

export const template = {
  category: "Hash table",
  pattern: "Remainder counts",
  templateName: "remainder-pairs",
  title: "Check If Array Pairs Are Divisible by k",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Triples", text: "Use three remainders for a triple sum." },
    { name: "Different modulus", text: "Use another modulus and the same pairing." },
  ],
  patterns: [
    { name: "Normalise remainders", text: "Fix negative remainders before counting." },
    { name: "Match complements", text: "Remainder r pairs only with k minus r." },
  ],
};
