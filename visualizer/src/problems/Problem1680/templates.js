// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Shift and append.
import { python } from './algorithm';

const SIMILAR = [
  { number: 190, title: "Reverse Bits", relation: 'similar_to', pattern: "bit by bit construction" },
  { number: 338, title: "Counting Bits", relation: 'similar_to', pattern: "bit length patterns" },
];

export const template = {
  category: "Bit Manipulation",
  pattern: "Shift and append",
  templateName: 'problem1680-main',
  title: "Concatenation of Consecutive Binary Numbers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Modulus", text: "Change the modulus." },
    { name: "Length update", text: "Increase length when i & (i - 1) == 0." },
  ],
  patterns: [
    { name: "Shift left then add", text: "Appending to a binary string is shift plus add." },
    { name: "Mod each step", text: "Keep numbers small." },
  ],
};
