import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Math",
  pattern: "Test each divisor of the length",
  templateName: "sorted-position-compare",
  title: "Sum of sortable integers",
  similarProblems: [
    { number: 189, title: "Rotate Array", relation: "similar_to", pattern: "rotations of an array or a block" },
    { number: 796, title: "Rotate String", relation: "similar_to", pattern: "check whether one arrangement is a rotation of another" },
    { number: 1752, title: "Check if Array Is Sorted and Rotated", relation: "similar_to", pattern: "sorted after at most a rotation" },
  ],
  code: python,
  commonChanges: [
    { name: "Allow swaps", text: "If blocks can be reordered, the check would compare sorted block contents." },
    { name: "Count divisors", text: "Count the working divisors instead of summing them." },
    { name: "One rotation per whole array", text: "Test only k equal to the array length." },
  ],
  patterns: [
    { name: "Divisors of n", text: "Only divisors of the length give equal blocks." },
    { name: "Sorted target", text: "A block works when some rotation equals the matching block of the sorted array." },
  ],
};
