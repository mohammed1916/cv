// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template walks a strided set of indices directly, reading only the elements a query touches.
import { python } from './algorithm';

const SIMILAR = [
  { number: 303, title: 'Range Sum Query - Immutable', relation: 'similar_to', pattern: 'a prefix sum answers a contiguous range, where this problem needs a strided one' },
  { number: 1588, title: 'Sum of All Odd Length Subarrays', relation: 'similar_to', pattern: 'a sum over a structured set of indices, built from the positions it touches' },
];

export const template = {
  category: 'Arrays',
  pattern: 'Stride through indices, sum what is read',
  templateName: 'strided-index-sum',
  title: 'Sum values on an arithmetic index set',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Many queries', text: 'Precompute sums per step size when the queries repeat; the stride walk is the baseline.' },
    { name: 'Modular sums', text: 'Reduce the running total at each addition, so the value stays within a fixed modulus.' },
    { name: 'Return value', text: 'Return the count of elements instead of their sum.' },
  ],
  patterns: [
    { name: 'Index set is arithmetic', text: 'Start, start plus step, start plus two steps, and so on; the bound is the array length.' },
    { name: 'Read only what is needed', text: 'A query touches its own indices and nothing else, so the array is never copied.' },
    { name: 'Reduce when stored', text: 'The modulus is applied to the stored total, which keeps numbers small without changing the result.' },
  ],
};
