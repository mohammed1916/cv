import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Smallest divisor present",
  templateName: "minimize-array-sum-using-divisible-replacements",
  title: "Minimize Array Sum Using Divisible Replacements",
  similarProblems: [
    { number: 1979, title: "Find Greatest Common Divisor of Array", relation: "similar_to", pattern: "divisibility between array values" },
    { number: 368, title: "Largest Divisible Subset", relation: "similar_to", pattern: "divisibility between array values" },
    { number: 2183, title: "Count Array Pairs Divisible by K", relation: "similar_to", pattern: "counting by divisibility" },
  ],
  code: python,
  commonChanges: [
    { name: "Largest divisor", text: "Replace the smallest present divisor with the largest proper one." },
    { name: "Any value, not just present ones", text: "If any divisor is allowed, the best replacement is 1." },
    { name: "Faster lookup", text: "Precompute the divisors of every value up to the maximum to avoid the inner scan." },
  ],
  patterns: [
    { name: "Targets stay available", text: "The smallest present divisor of x is the same after other values are replaced, so each value is independent." },
    { name: "Sort the distinct values", text: "Scan from the smallest and stop at the first divisor." },
  ],
};
