// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: XOR total trick.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1720, title: "Decode XORed Array", relation: 'similar_to', pattern: "XOR chain" },
  { number: 136, title: "Single Number", relation: 'similar_to', pattern: "XOR cancellation" },
];

export const template = {
  category: "Bit Manipulation",
  pattern: "XOR total trick",
  templateName: 'problem1734-main',
  title: "Decode XORed Permutation",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Total", text: "XOR of 1 to n." },
    { name: "Chain", text: "Then decode forward." },
  ],
  patterns: [
    { name: "Odd positions", text: "Cancel all but the first." },
    { name: "Permutation", text: "XOR of 1 to n is known." },
  ],
};
