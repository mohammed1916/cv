// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Heap of largest costs.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1046, title: "Last Stone Weight", relation: 'similar_to', pattern: "repeated extraction from a heap" },
  { number: 871, title: "Minimum Number of Refueling Stops", relation: 'similar_to', pattern: "spend a heap of earlier choices on need" },
];

export const template = {
  category: "Heap",
  pattern: "Heap of largest costs",
  templateName: 'problem1642-main',
  title: "Furthest Building You Can Reach",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Resource mix", text: "Change the second resource to something spent from the smallest item." },
    { name: "Greedy choice", text: "Keep a min heap of top k to decide what to pay." },
  ],
  patterns: [
    { name: "Retroactive greedy", text: "Use the best resource on the largest cost seen so far." },
    { name: "Heap of used ladders", text: "Pop the smallest when the heap grows too large." },
  ],
};
