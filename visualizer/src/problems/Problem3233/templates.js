// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// A number has exactly three divisors only when it is the square of a prime, so counting the special numbers means counting prime squares.

const SIMILAR = [
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'sieve over a range' },
  { number: 279, title: 'Perfect Squares', relation: 'similar_to', pattern: 'count squares up to a bound' },
  { number: 2507, title: 'Smallest Value After Replacing With Sum of Prime Factors', relation: 'similar_to', pattern: 'prime factors of a value' },
];

const CODE = `def not_special(l, r):
    total = r - l + 1
    special = 0
    for p in primes_up_to(isqrt(r)):      # special numbers are squares of primes
        if l <= p * p <= r:
            special += 1
    return total - special
`;

export const template = {
  category: 'Math',
  pattern: 'Count prime squares in a range',
  templateName: 'prime-square-count',
  title: 'Find the Count of Numbers Which Are Not Special',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range', text: 'The count uses the bounds l and r.' },
    { name: 'Square root', text: 'Only primes up to the square root matter.' },
    { name: 'Empty range', text: 'A range with no primes gives all numbers as not special.' },
  ],
  patterns: [
    { name: 'Prime squares', text: 'A number with exactly three divisors is a prime square.' },
    { name: 'Sieve', text: 'A sieve lists the primes up to the root.' },
    { name: 'Complement count', text: 'Count the special ones and subtract.' },
  ],
};
