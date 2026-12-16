// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sieve-and-range method: build a prime table once, then sum over the range.

const SIMILAR = [
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'sieve of Eratosthenes marks composites' },
  { number: 2523, title: 'Closest Prime Numbers in Range', relation: 'similar_to', pattern: 'precompute primes, then answer range questions' },
];

const CODE = `def sum_primes_between(n):
    def is_prime(x):
        if x < 2:
            return False
        d = 2
        while d * d <= x:
            if x % d == 0:
                return False
            d += 1
        return True
    rev = int(str(n)[::-1])
    lo, hi = min(n, rev), max(n, rev)
    return sum(x for x in range(lo, hi + 1) if is_prime(x))
`;

export const template = {
  category: 'Math',
  pattern: 'Primes in a range',
  templateName: 'prime-range-sum',
  title: 'Sum of primes between a number and its reverse',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range bounds', text: 'Take the minimum and maximum of the two endpoints before looping.' },
    { name: 'Primality test', text: 'Replace trial division with a sieve when the range is large.' },
    { name: 'Digit reversal', text: 'Reverse through the string form so leading zeros are dropped.' },
  ],
  patterns: [
    { name: 'Trial division', text: 'Checking up to the square root is enough for small values.' },
    { name: 'Endpoint order', text: 'The reverse can be smaller or larger, so order the bounds first.' },
    { name: 'Range filter', text: 'Filter the range by a predicate and sum the matches.' },
  ],
};
