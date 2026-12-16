// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Bit Manipulation",
  pattern: "Gray code with XOR shift",
  templateName: "problem1238-main",
  title: "Circular Permutation in Binary Representation",
  similarProblems: [
    {
      "number": 89,
      "title": "Gray Code",
      "relation": "similar_to",
      "pattern": "reflected Gray code"
    },
    {
      "number": 78,
      "title": "Subsets",
      "relation": "similar_to",
      "pattern": "all bit masks of n bits"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Different start", text: "XOR every entry with the start value to rotate the cycle." },
    { name: "Rotate instead", text: "Find the start in the sequence and rotate the list to begin there." },
  ],
  patterns: [
    { name: "Reflect and prefix", text: "Build the next code by mirroring the list and adding a high bit." },
    { name: "One-bit neighbours", text: "XOR with a constant keeps neighbour differences at one bit." },
  ],
};
