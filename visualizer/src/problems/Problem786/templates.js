// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: min-heap of fractions.
import { python } from './algorithm'

const SIMILAR = [
  { number: 378, title: "Kth Smallest Element in a Sorted Matrix", relation: 'similar_to', pattern: "same min-heap of fractions idea" },
  { number: 373, title: "Find K Pairs with Smallest Sums", relation: 'similar_to', pattern: "same min-heap of fractions idea" },
];

export const template = {
  category: "Heap",
  pattern: "Min-heap of fractions",
  templateName: "kth-pair-heap",
  title: "K-th Smallest Prime Fraction",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Alternative", text: "Binary search the fraction value and count pairs under it." },
    { name: "Heap seeding", text: "Insert one candidate per row." },
  ],
  patterns: [
    { name: "Pop and push", text: "Replace a popped item with its successor." },
    { name: "Compare by cross product", text: "Avoid decimals when comparing." },
  ],
};
