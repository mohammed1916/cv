import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Bit Manipulation",
  pattern: "Enumerate all-ones numbers",
  templateName: "count-monobit-integers",
  title: "Count Monobit Integers",
  similarProblems: [
    { number: 693, title: "Binary Number with Alternating Bits", relation: "similar_to", pattern: "test the binary pattern of a number" },
    { number: 191, title: "Number of 1 Bits", relation: "similar_to", pattern: "reason about the set bits of an integer" },
  ],
  code: python,
  commonChanges: [
    { name: "Other pattern", text: "Count numbers whose binary form is alternating by generating 1, 2, 5, 10, 21 and so on." },
    { name: "Range lower bound", text: "For a range [a, b], count generated values up to b and subtract those below a." },
    { name: "Include zero", text: "Zero counts here as all-equal bits; drop it if the statement starts from 1." },
  ],
  patterns: [
    { name: "Generate, do not scan", text: "The valid values are 0 and 2^L - 1, so only about log n values need checking." },
    { name: "Edge cases", text: "n = 0 returns 1, and n = 1 returns 2." },
  ],
};
