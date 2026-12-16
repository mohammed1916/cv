// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Two heaps for the ends',
  templateName: 'approach-two-heaps-for-the-ends',
  title: 'Total Cost to Hire K Workers',
  similarProblems: [
    { number: 1882, title: "Process Tasks Using Servers", relation: "similar_to", pattern: "heaps of candidates" },
    { number: 23, title: "Merge k Sorted Lists", relation: "similar_to", pattern: "compare the heads of several lists" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Candidates", text: "The pool size changes with candidates." },
    { name: "Ties", text: "Break ties by the smaller index." },
  ],
  patterns: [
    { name: "Two heaps", text: "One heap for each end." },
    { name: "Refill", text: "After taking from a heap, refill from the next position." },
  ],
};
