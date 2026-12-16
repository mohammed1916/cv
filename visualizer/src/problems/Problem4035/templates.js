// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Brute force removal and split count',
  templateName: 'problem4035-main',
  title: 'Maximum Valid Split Positions I',
  similarProblems: [
    { number: 2584, title: "Split the Array to Make Coprime Products", relation: "similar_to", pattern: "compare a left part and a right part at every split" },
    { number: 238, title: "Product of Array Except Self", relation: "similar_to", pattern: "combine a left part and a right part with removal of one element" },
  ],
  code: python,
  commonChanges: [
    { name: "Faster version", text: "Prefix and suffix gcd arrays count the valid splits of one array in linear time; do this for each removal." },
    { name: "No removal", text: "The choice list includes not removing anything, so the original array is also scored." },
    { name: "Different compare", text: "Compare sums or products of the two sides instead of gcd; only the side summary changes." },
  ],
  patterns: [
    { name: "Try each removal", text: "Build the array for each one-element removal, plus the untouched array." },
    { name: "Count equal-gcd splits", text: "For each split, compute the gcd of both sides and count it when they are equal." },
    { name: "Short arrays", text: "An array with fewer than two items has no split and scores 0." },
  ],
};
