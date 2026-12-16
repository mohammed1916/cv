// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic programming",
  pattern: "Memoized recurrence",
  templateName: "memoized-recurrence",
  title: "Fibonacci Number",
  similarProblems: [
    { number: 70, title: "Climbing Stairs", relation: 'similar_to', pattern: "memoized recurrence" },
    { number: 1137, title: "N-th Tribonacci Number", relation: 'similar_to', pattern: "memoized recurrence" },
  ],
  code: python,
  commonChanges: [
    { name: "Recurrence length", text: "Use the last three values for a Tribonacci variant." },
    { name: "Space", text: "Keep only the last two values instead of the whole table." },
  ],
  patterns: [
    { name: "Memoization", text: "Cache each result so the tree of calls collapses to a line." },
    { name: "Bottom up", text: "Iterate from the base cases up to n." },
  ],
};
