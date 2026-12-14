// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts how many times a prime divides n! by summing n divided by each power of the prime.
import { python } from './algorithm';

const SIMILAR = [
  { number: 793, title: 'Preimage Size of Factorial Zeroes Function', relation: 'variation_of', pattern: 'inverts the same trailing-zero count to find how many n give a given count' },
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'counts items under a limit with a method that works per prime factor or per multiple' },
  { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'counts a digit place by place, summing the contribution of each power of ten' },
];

export const template = {
  category: 'Math',
  pattern: 'Count the power of a factor',
  templateName: 'count-prime-power-in-factorial',
  title: 'Factorial trailing zeroes',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other base', text: 'For a base b with prime factors, take the minimum over the primes of the count of each prime power in n factorial divided by its exponent.' },
    { name: 'Different count', text: 'Count the factors of a prime other than five by changing the divisor; the loop does not change.' },
    { name: 'Large n', text: 'The loop runs once per power of five, so very large n needs no change.' },
  ],
  patterns: [
    { name: 'Limiting factor', text: 'A zero needs a factor of ten, and the two-factors are more plentiful, so only the fives set the count.' },
    { name: 'Sum over powers', text: 'Each power of five adds the multiples that carry an extra factor, so the sum counts every one.' },
    { name: 'Logarithmic steps', text: 'The powers grow geometrically, so the loop takes about log base five of n steps.' },
  ],
};
