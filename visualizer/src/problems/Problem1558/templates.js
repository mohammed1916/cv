// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Set bits plus the longest bit length.
import { python } from './algorithm';

const SIMILAR = [
  { number: 191, title: "Number of 1 Bits", relation: 'similar_to', pattern: "counting set bits" },
  { number: 338, title: "Counting Bits", relation: 'similar_to', pattern: "set bits for a range of values" },
  { number: 453, title: "Minimum Moves to Equal Array Elements", relation: 'similar_to', pattern: "counting required moves" },
];

export const template = {
  category: "Bit manipulation",
  pattern: "Set bits plus the longest bit length",
  templateName: "bits-plus-doubles",
  title: "Minimum Numbers of Function Calls to Make Target Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other operation", text: "Change the global operation to tripling." },
    { name: "Largest bit", text: "Track the largest value to get the number of doublings." },
  ],
  patterns: [
    { name: "Add the bits", text: "Sum the set bits of every value." },
    { name: "Doublings equal length minus one", text: "Use the longest bit length for the shared doublings." },
  ],
};
