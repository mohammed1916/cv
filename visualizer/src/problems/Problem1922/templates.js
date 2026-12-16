// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Fast power.
import { python } from './algorithm';

const SIMILAR = [
  { number: 50, title: "Pow(x, n)", relation: 'similar_to', pattern: "fast exponentiation" },
  { number: 1220, title: "Count Vowels Permutation", relation: 'similar_to', pattern: "counting with a modulus" },
];

export const template = {
  category: "Math",
  pattern: "Fast power",
  templateName: 'problem1922-main',
  title: "Count Good Numbers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Choices", text: "Change the digit sets." },
    { name: "Modulus", text: "Use pow with mod." },
  ],
  patterns: [
    { name: "Slot choices", text: "Product rule." },
    { name: "Binary power", text: "Square and multiply." },
  ],
};
