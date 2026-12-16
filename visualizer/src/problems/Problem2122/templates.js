// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Rebuild the original array from the shuffled mix of its lower and higher copies.
import { python } from './algorithm';

const SIMILAR = [
  { number: 532, title: "K-diff Pairs in an Array", relation: 'similar_to', pattern: "pairs at a fixed gap" },
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "find a partner with a map" },
  { number: 954, title: "Array of Doubled Pairs", relation: 'similar_to', pattern: "sort and match with counts" },
];

export const template = {
  category: "Hash table",
  pattern: "Sort and greedy pairing",
  templateName: "sorted-pair-match",
  title: "Recover the Original Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different gap rule", text: "Change the partner value from x plus 2k to your gap." },
    { name: "Count only", text: "Return just how many gaps work." },
  ],
  patterns: [
    { name: "Candidate gaps", text: "The first value in sorted order fixes the choices." },
    { name: "Counted matching", text: "Use a counter to consume partners." },
  ],
};
