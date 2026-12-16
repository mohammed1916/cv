// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Mirror position with flip.
import { python } from './algorithm';

const SIMILAR = [
  { number: 89, title: 'Gray Code', relation: 'similar_to', pattern: 'a sequence built by reflecting and extending itself' },
  { number: 779, title: "K-th Symbol in Grammar", relation: 'similar_to', pattern: "a position in a recursively built string" },
];

export const template = {
  category: "Recursion",
  pattern: "Mirror position with flip",
  templateName: "mirror-position",
  title: "Find Kth Bit in Nth Binary String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other rule", text: "Change the way the right half is formed." },
    { name: "Build the string", text: "Construct the full string for small n." },
  ],
  patterns: [
    { name: "Halving structure", text: "Each level doubles the length plus one." },
    { name: "Flip on mirror", text: "Reflecting a position inverts the bit." },
  ],
};
