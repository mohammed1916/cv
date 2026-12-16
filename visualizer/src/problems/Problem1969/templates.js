// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pair the extreme values and raise the middle value to a power.
import { python } from './algorithm';

const SIMILAR = [
  { number: 50, title: "Pow(x, n)", relation: 'similar_to', pattern: "fast exponentiation" },
  { number: 1922, title: "Count Good Numbers", relation: 'similar_to', pattern: "fast power with a modulus" },
];

export const template = {
  category: "Math and modular power",
  pattern: "Fast power for repeated pairs",
  templateName: "fast-power-pairs",
  title: "Smallest non-zero product after swaps",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Another modulus", text: "Change the modulus, keeping fast power." },
    { name: "Maximum product", text: "Keep different pairing for the largest product." },
  ],
  patterns: [
    { name: "Pair complements", text: "The value and its complement trade bits." },
    { name: "Square and multiply", text: "Fast power handles large exponents." },
  ],
};
