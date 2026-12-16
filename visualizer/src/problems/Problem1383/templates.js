// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Fix the minimum, keep the best k.
import { python } from './algorithm';

const SIMILAR = [
  { number: 857, title: "Minimum Cost to Hire K Workers", relation: "similar_to", pattern: "sort by a ratio and keep k in a heap" },
  { number: 2542, title: "Maximum Subsequence Score", relation: "similar_to", pattern: "a sum multiplied by a minimum" },
  { number: 502, title: "IPO", relation: "similar_to", pattern: "a heap of the best available choices" },
];

export const template = {
  category: "Sort and Heap",
  pattern: "Fix the minimum, keep the best k",
  templateName: "fix-the-minimum-keep-the-best-k",
  title: "Maximum Performance of a Team",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Objective", text: "Use a sum of values times the minimum, or other products." },
    { name: "Heap type", text: "Use a max heap for the opposite aim." },
  ],
  patterns: [
    { name: "Fix the minimum", text: "Sorting makes the current item the smallest." },
    { name: "Heap of k", text: "The heap keeps the best k of those seen." },
  ],
};
