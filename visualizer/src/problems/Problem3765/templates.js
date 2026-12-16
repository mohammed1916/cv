// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Number Theory',
  pattern: 'Test each piece for primality',
  templateName: 'problem3765-main',
  title: 'Complete Prime Number',
  similarProblems: [
    { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'primality tests over a range' },
    { number: 762, title: 'Prime Number of Set Bits in Binary Representation', relation: 'similar_to', pattern: 'apply a primality check to a derived number' },
  ],
  code: python,
  commonChanges: [
    { name: 'Faster test', text: 'Precompute a sieve when many pieces are checked.' },
    { name: 'Only prefixes', text: 'Drop the suffix checks to test only the prefix rule.' },
  ],
  patterns: [
    { name: 'Split the digits', text: 'Every prefix and every suffix of the digit string is a piece to test.' },
    { name: 'Edge case', text: 'The digit 1 is not prime, so a number starting with 1 fails.' },
  ],
};
