// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Bit Manipulation",
  pattern: "Prefix XOR",
  templateName: "problem1310-main",
  title: "XOR Queries of a Subarray",
  similarProblems: [
    {
      "number": 303,
      "title": "Range Sum Query - Immutable",
      "relation": "similar_to",
      "pattern": "prefix totals for ranges"
    },
    {
      "number": 136,
      "title": "Single Number",
      "relation": "similar_to",
      "pattern": "XOR properties"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Range sum", text: "Replace XOR with plus and minus." },
    { name: "Update support", text: "Use a Fenwick tree when values change." },
  ],
  patterns: [
    { name: "XOR cancels", text: "x xor x is zero, so overlap cancels." },
    { name: "Prefix on both ends", text: "Range = prefix[r+1] xor prefix[l]." },
  ],
};
