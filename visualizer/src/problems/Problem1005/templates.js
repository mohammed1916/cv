// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Flip the smallest first",
  templateName: "problem1005-flip-the-smallest-first",
  title: "Maximize Sum Of Array After K Negations",
  similarProblems: [
    { number: 561, title: "Array Partition", relation: 'similar_to', pattern: "sort to pick best values" },
    { number: 1029, title: "Two City Scheduling", relation: 'similar_to', pattern: "sort then greedy pick" },
  ],
  code: python,
  commonChanges: [
    { name: "Leftover flips", text: "An odd leftover count flips the smallest absolute value once." },
    { name: "Zero", text: "If the array holds a zero, extra flips cost nothing." },
  ],
  patterns: [
    { name: "Sort", text: "Flip negatives from the most negative upward." },
    { name: "Parity", text: "Two flips of one value cancel, so only parity of the remainder matters." },
  ],
};
