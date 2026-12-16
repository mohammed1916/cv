import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Greedy",
  pattern: "Greedy bit assignment",
  templateName: "maximum-bitwise-xor-after-rearrangement",
  title: "Maximum Bitwise XOR After Rearrangement",
  similarProblems: [
    { number: 421, title: "Maximum XOR of Two Numbers in an Array", relation: "similar_to", pattern: "build the XOR bit by bit from the top" },
    { number: 2429, title: "Minimize XOR", relation: "similar_to", pattern: "choose bits greedily to optimise an XOR" },
  ],
  code: python,
  commonChanges: [
    { name: "Minimise the XOR", text: "Pick the same bit as s whenever possible, so the XOR is zero." },
    { name: "Fixed bit counts", text: "The counts of ones and zeros in t are the stock to spend; changing t changes only these counts." },
    { name: "Order matters", text: "Go from the most significant bit down, since earlier bits dominate the value." },
  ],
  patterns: [
    { name: "Prefer the opposite bit", text: "For each bit of s, spend a bit of t that differs when one is left." },
    { name: "Fallback", text: "When the wanted bit is used up, spend the other one." },
  ],
};
