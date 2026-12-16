// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 898, title: "Bitwise ORs of Subarrays", relation: 'similar_to', pattern: "OR values of subarrays" },
  { number: 1521, title: "Find a Value of a Mysterious Function Closest to Target", relation: 'similar_to', pattern: "bits across subarrays" },
  { number: 2401, title: "Longest Nice Subarray", relation: 'similar_to', pattern: "track bits in a window" },
];

export const template = {
  category: "Bit manipulation",
  pattern: "Last seen position per bit",
  templateName: "smallest-subarrays-with-maximum-bitwise-or",
  title: "Smallest Subarrays With Maximum Bitwise OR",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "AND version", text: "Track the last position where a bit is zero instead." },
    { name: "Bit width", text: "The number of bits sets the cost per step." },
  ],
  patterns: [
    { name: "Right to left", text: "Walk from the end and note the latest index of every bit." },
    { name: "Reach", text: "The answer for a start is the farthest of those indices." },
  ],
};
