// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Bit Manipulation",
  pattern: "Bit by bit",
  templateName: "problem1318-bit-by-bit",
  title: "Minimum Flips to Make a OR b Equal to c",
  similarProblems: [
    { number: 191, title: "Number of 1 Bits", relation: 'similar_to', pattern: "inspect bits" },
    { number: 338, title: "Counting Bits", relation: 'similar_to', pattern: "compute bit counts" },
    { number: 461, title: "Hamming Distance", relation: 'similar_to', pattern: "compare bits" },
  ],
  code: python,
  commonChanges: [
    { name: "Operator", text: "Replace OR with AND or XOR and re-derive the bit cases." },
    { name: "Width", text: "Loop over as many bits as the largest input." },
  ],
  patterns: [
    { name: "Per bit cases", text: "If c bit is 1, flip one when both are 0; if 0, flip each 1." },
    { name: "Sum flips", text: "The answer is the sum over all bits." },
  ],
};
