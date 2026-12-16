// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sieves primes, then checks consecutive prime windows with prefix sums.

const SIMILAR = [
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'sieve of Eratosthenes up to a bound' },
  { number: 2523, title: 'Closest Prime Numbers in Range', relation: 'similar_to', pattern: 'sieve the range, then scan the primes' },
];

const CODE = `def largest_prime_consecutive_sum(limit):
    sieve = [True] * (limit + 1)
    sieve[0:2] = [False, False]
    for i in range(2, int(limit ** 0.5) + 1):
        if sieve[i]:
            sieve[i * i::i] = [False] * len(sieve[i * i::i])
    primes = [i for i, ok in enumerate(sieve) if ok]
    best = -1
    prefix = [0]
    for p in primes:
        prefix.append(prefix[-1] + p)
    for i in range(len(primes)):
        for j in range(i + 1, len(primes)):
            s = prefix[j + 1] - prefix[i]
            if s > limit:
                break
            if sieve[s]:
                best = max(best, s)
    return best
`;

export const template = {
  category: 'Number Theory',
  pattern: 'Sieve with prefix sums',
  templateName: 'sieve-prefix-windows',
  title: 'Largest prime from consecutive prime sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bound', text: 'Change the sieve limit to the largest value the statement allows.' },
    { name: 'Window length', text: 'Fix the window length if the statement specifies one.' },
  ],
  patterns: [
    { name: 'Sieve once', text: 'Prime tests become array lookups after one sieve.' },
    { name: 'Break early', text: 'Once a consecutive sum passes the bound, longer windows only grow.' },
  ],
};
