// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts the primes up to n, then multiplies the number of ways to order each group of positions by factorials.
import { python } from './algorithm';

const SIMILAR = [
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'counts the primes up to a limit with a sieve' },
  { number: 60, title: 'Permutation Sequence', relation: 'similar_to', pattern: 'uses factorials to count arrangements' },
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'counts and lists the arrangements of a set of distinct values' },
];

export const template = {
  category: 'Counting and factorials',
  pattern: 'Count primes, then factorials',
  templateName: 'count-classes-times-factorials',
  title: 'Prime arrangements',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different classes', text: 'Count another kind of position and multiply its factorial in the same way.' },
    { name: 'Modulo', text: 'Take the product modulo the required prime at each multiplication.' },
    { name: 'Sieve', text: 'Use a sieve for the counts when n is large.' },
  ],
  patterns: [
    { name: 'Two groups are independent', text: 'Arrangements of prime positions and of the others can be chosen independently.' },
    { name: 'Factorial for each group', text: 'Each group of distinct positions contributes the factorial of its size.' },
    { name: 'Count then combine', text: 'The answer is the product of the two group counts.' },
  ],
};
