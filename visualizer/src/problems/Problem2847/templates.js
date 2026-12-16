// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
// Similar problems and common changes are not authored yet: the stage shows the pattern only until they are.
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Greedy division from nine down to two",
  templateName: "smallest-number-with-given-digit-product",
  title: "Smallest Number With Given Digit Product",
  similarProblems: [
    { number: 625, title: 'Minimum Factorization', relation: 'similar_to', pattern: 'divide out digits from nine to two, then order the digits' },
    { number: 650, title: '2 Keys Keyboard', relation: 'similar_to', pattern: 'break a number into factors greedily' },
  ],
  code: python,
  commonChanges: [
    { name: 'Largest result', text: 'Sort the peeled digits from large to small to get the largest number instead.' },
    { name: 'Limited digit set', text: 'Divide only by an allowed set of digits and fail if anything else is left over.' },
  ],
  patterns: [
    { name: "Greedy division from nine down to two", text: "Divide out the largest digits first and then sort the digits to form the smallest number." },
  ],
};
