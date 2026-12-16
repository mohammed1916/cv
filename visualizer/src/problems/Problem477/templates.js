// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Bit manipulation",
  pattern: "Per-bit column counting",
  templateName: "per-bit-column-counting",
  title: "Total Hamming Distance",
  similarProblems: [
    { number: 461, title: "Hamming Distance", relation: 'similar_to', pattern: "per-bit column counting" },
    { number: 191, title: "Number of 1 Bits", relation: 'similar_to', pattern: "per-bit column counting" },
    { number: 338, title: "Counting Bits", relation: 'similar_to', pattern: "per-bit column counting" },
  ],
  code: python,
  commonChanges: [
    { name: "Pair metric", text: "Replace differing bits with another per-bit rule, keeping the column count idea." },
    { name: "Bit width", text: "Loop over as many bit positions as the largest value needs." },
  ],
  patterns: [
    { name: "Column counting", text: "Treat each bit position separately and combine counts instead of comparing every pair." },
    { name: "Ones times zeros", text: "Each pair that differs in a bit pairs one set with one unset number." },
  ],
};
