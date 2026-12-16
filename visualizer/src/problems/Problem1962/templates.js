// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Take the largest pile, halve it rounded up, and put it back.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1046, title: "Last Stone Weight", relation: 'similar_to', pattern: "repeated removal of the largest" },
  { number: 2208, title: "Minimum Operations to Halve Array Sum", relation: 'similar_to', pattern: "halve the largest repeatedly" },
];

export const template = {
  category: "Heap",
  pattern: "Max heap of piles",
  templateName: "max-heap-greedy",
  title: "Minimise total after k removals",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different shrink", text: "Replace the halving rule with another reduction." },
    { name: "Min total goal", text: "Switch to a min heap when shrinking the smallest." },
  ],
  patterns: [
    { name: "Largest first", text: "The largest pile gives the biggest saving." },
    { name: "Heap order", text: "The heap always gives the largest pile." },
  ],
};
