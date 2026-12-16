import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Stack",
  pattern: "Merge into the top",
  templateName: "stack-merge-equal",
  title: "Merge adjacent equal elements",
  similarProblems: [
    { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: "similar_to", pattern: "stack that reacts to equal neighbours" },
    { number: 735, title: "Asteroid Collision", relation: "similar_to", pattern: "a new item may cascade through several stack tops" },
  ],
  code: python,
  commonChanges: [
    { name: "Merge rule", text: "Change the merge from equal values summing to another rule, such as equal values becoming one larger value." },
    { name: "Right to left", text: "Run the same stack from the other end for a mirrored rule." },
    { name: "Count the merges", text: "Keep a counter that increases at each pop to report how many merges happened." },
  ],
  patterns: [
    { name: "Cascade", text: "After a merge the new value may equal the next top, so keep popping while tops match." },
    { name: "Final stack is the answer", text: "Whatever remains on the stack, bottom to top, is the result." },
  ],
};
