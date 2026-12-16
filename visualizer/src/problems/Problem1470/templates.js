// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Interleave two halves.
import { python } from './algorithm';

const SIMILAR = [
  { number: 189, title: "Rotate Array", relation: 'similar_to', pattern: "rearranging an array by index" },
  { number: 88, title: "Merge Sorted Array", relation: 'similar_to', pattern: "combining two halves" },
  { number: 2149, title: "Rearrange Array Elements by Sign", relation: 'similar_to', pattern: "alternating output positions" },
];

export const template = {
  category: "Array",
  pattern: "Interleave two halves",
  templateName: "interleave-halves",
  title: "Shuffle the Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Three groups", text: "Interleave three parts by stepping the index by three." },
    { name: "In place", text: "Pack two values into one cell to avoid extra space." },
  ],
  patterns: [
    { name: "Index mapping", text: "Position 2i takes the first half, 2i plus 1 the second." },
    { name: "One pass", text: "A single loop over n builds the answer." },
  ],
};
