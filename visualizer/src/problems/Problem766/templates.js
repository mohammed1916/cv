// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: diagonal compare.
import { python } from './algorithm'

const SIMILAR = [
  { number: 54, title: "Spiral Matrix", relation: 'similar_to', pattern: "same diagonal compare idea" },
  { number: 48, title: "Rotate Image", relation: 'similar_to', pattern: "same diagonal compare idea" },
];

export const template = {
  category: "Matrix",
  pattern: "Diagonal compare",
  templateName: "diagonal-equality",
  title: "Toeplitz Matrix",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Diagonal rule", text: "Compare to the upper-left cell." },
    { name: "Large input", text: "Process one row at a time." },
  ],
  patterns: [
    { name: "Neighbour test", text: "Each cell must equal its diagonal predecessor." },
    { name: "Early exit", text: "Stop at the first mismatch." },
  ],
};
