// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Bit Manipulation",
  pattern: "Reflect and prefix",
  templateName: "gray-code-reflect",
  title: "Gray Code",
  similarProblems: [
    { number: 78, title: "Subsets", relation: 'similar_to', pattern: "reflect and prefix" },
    { number: 1238, title: "Circular Permutation in Binary Representation", relation: 'similar_to', pattern: "reflect and prefix" },
    { number: 191, title: "Number of 1 Bits", relation: 'similar_to', pattern: "reflect and prefix" },
  ],
  code: python,
  commonChanges: [
    { name: "Formula", text: "The code for i is i xor shifted right by one." },
    { name: "Start value", text: "Rotate the sequence to begin at a chosen number." },
  ],
  patterns: [
    { name: "Mirror", text: "Copy the list in reverse and set the new top bit on the copy." },
    { name: "One bit change", text: "Neighbouring codes differ in exactly one bit." },
  ],
};
