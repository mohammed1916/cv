// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Running XOR fold.
import { python } from './algorithm';

const SIMILAR = [
  { number: 136, title: "Single Number", relation: 'similar_to', pattern: "XOR to cancel pairs" },
  { number: 1720, title: "Decode XORed Array", relation: 'similar_to', pattern: "XOR to rebuild values" },
  { number: 268, title: "Missing Number", relation: 'similar_to', pattern: "XOR over an index range" },
];

export const template = {
  category: "Bit manipulation",
  pattern: "Running XOR fold",
  templateName: "xor-fold",
  title: "XOR Operation in an Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Closed form", text: "Use the pattern of XOR over ranges for constant time." },
    { name: "Other fold", text: "Use AND or OR in place of XOR." },
  ],
  patterns: [
    { name: "Fold left", text: "Combine values one at a time." },
    { name: "Generated input", text: "The values come from a formula, not a list." },
  ],
};
