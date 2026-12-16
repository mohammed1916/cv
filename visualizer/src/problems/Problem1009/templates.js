// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Bit Manipulation",
  pattern: "Mask of ones",
  templateName: "problem1009-mask-of-ones",
  title: "Complement of Base 10 Integer",
  similarProblems: [
    { number: 476, title: "Number Complement", relation: 'similar_to', pattern: "flip bits to the highest set bit" },
    { number: 191, title: "Number of 1 Bits", relation: 'similar_to', pattern: "count set bits" },
    { number: 190, title: "Reverse Bits", relation: 'similar_to', pattern: "work bit by bit" },
  ],
  code: python,
  commonChanges: [
    { name: "Mask", text: "Build a mask of ones with the same bit length as the number." },
    { name: "Zero", text: "Zero maps to one by convention." },
  ],
  patterns: [
    { name: "XOR with mask", text: "XOR with the mask flips just the significant bits." },
    { name: "Length first", text: "Find the bit length before flipping." },
  ],
};
