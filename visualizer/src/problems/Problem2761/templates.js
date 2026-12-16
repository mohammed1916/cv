// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sieve plus pair check: mark primes up to n, then test each prime p whose partner n - p is also prime.

const SIMILAR = [
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'sieve of Eratosthenes up to a limit' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'look for a partner that completes the sum' },
];

const CODE = `def prime_pairs(n):
    if n < 4:
        return []
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    for i in range(2, int(n ** 0.5) + 1):
        if is_prime[i]:
            for j in range(i * i, n + 1, i):
                is_prime[j] = False
    result = []
    for p in range(2, n // 2 + 1):
        if is_prime[p] and is_prime[n - p]:
            result.append([p, n - p])
    return result
`;

export const template = {
  category: 'Math',
  pattern: 'Sieve then pair',
  templateName: 'sieve-partner-check',
  title: 'Prime pairs with target sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target', text: 'Change n; the sieve size follows it.' },
    { name: 'Order', text: 'Keep pairs sorted by the first value, as the loop already does.' },
  ],
  patterns: [
    { name: 'Sieve once', text: 'Build the prime table once and reuse it for every check.' },
    { name: 'Check the partner', text: 'A pair is valid when both values are prime.' },
  ],
};
