// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template factors the product into primes, then counts the ways to share each prime's exponent across the positions with stars and bars.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2338, title: 'Count the Number of Ideal Arrays', relation: 'variation_of', pattern: 'the same prime exponents and combinations counted by stars and bars' },
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'counts arrangements with a combinatorial formula' },
  { number: 172, title: 'Factorial Trailing Zeroes', relation: 'similar_to', pattern: 'uses prime factors of a number' },
];

export const template = {
  category: 'Combinatorics',
  pattern: 'Prime factors and stars and bars',
  templateName: 'prime-exponents-stars-bars',
  title: 'Count arrays by product',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Modulo', text: 'Take the answer modulo the required prime.' },
    { name: 'Different positions', text: 'Keep the same formula with the number of positions changed.' },
    { name: 'Single query', text: 'Compute one query without the per-query table.' },
  ],
  patterns: [
    { name: 'Primes are independent', text: 'Each prime exponent is shared across the positions on its own.' },
    { name: 'Stars and bars', text: 'The ways to share an exponent among positions are a binomial count.' },
    { name: 'Multiply the choices', text: 'The answer is the product over the primes.' },
  ],
};
