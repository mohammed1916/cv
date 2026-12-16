// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'sieve all primes below a bound' },
  { number: 762, title: 'Prime Number of Set Bits in Binary Representation', relation: 'general_pattern', pattern: 'primality test applied across a range' },
];

export const template = {
  category: 'Math',
  pattern: 'Trial division scan',
  templateName: 'problem2523-main',
  title: 'Closest Prime Numbers in Range',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Larger range', text: 'For big ranges use a sieve instead of trial division.' },
    { name: 'Other gap rule', text: 'Pick the largest gap instead of the smallest by flipping the comparison.' },
  ],
  patterns: [
    { name: 'Primes in order', text: 'Walk the primes in order and compare each adjacent pair.' },
    { name: 'Fewer than two', text: 'If the range holds fewer than two primes, return the not found answer.' },
  ],
};
