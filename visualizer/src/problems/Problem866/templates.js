// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the candidate generator: build palindromes in order from their first half and test each for primality.
import { python as CODE } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Generate palindromes in order, then test each',
  templateName: 'palindrome-candidates-then-test',
  title: 'Prime palindrome',
  similarProblems: [
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'expand around each centre to build palindromes' },
  { number: 9, title: 'Palindrome Number', relation: 'similar_to', pattern: 'reverse half of the digits and compare' },
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'sieve or test primes up to a bound' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Digit count', text: 'Skip even-length palindromes, since they are divisible by 11, and only the half-building step changes.' },
    { name: 'Bound', text: 'Change the lower bound to a count or an upper limit, and the stop condition moves with it.' },
    { name: 'Test', text: 'Replace the primality test with another check, such as a square-root trial division, and the generator stays the same.' },
  ],
  patterns: [
    { name: 'Build from the first half', text: 'A palindrome is fixed by its first half, so generating halves enumerates every palindrome in order.' },
    { name: 'Enumerate candidates, then filter', text: 'Generate the smaller set of candidates first, then test each one with the expensive check.' },
    { name: 'Skip impossible shapes', text: 'Known divisibility facts remove whole families of candidates before any test runs.' },
  ],
};
