// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the unbounded coin DP: primes are the coins and the table stores the fewest coins per sum.

const SIMILAR = [
  { number: 322, title: 'Coin Change', relation: 'variation_of', pattern: 'fewest coins to reach an amount, with unlimited uses' },
  { number: 279, title: 'Perfect Squares', relation: 'variation_of', pattern: 'fewest squares that sum to n, the same table with squares as coins' },
];

const CODE = `def min_primes_to_sum(target):
    def is_prime(p):
        if p < 2:
            return False
        d = 2
        while d * d <= p:
            if p % d == 0:
                return False
            d += 1
        return True

    primes = [p for p in range(2, target + 1) if is_prime(p)]
    INF = float("inf")
    best = [0] + [INF] * target          # best[x]: fewest primes that sum to x
    for x in range(1, target + 1):
        for p in primes:
            if p > x:
                break
            best[x] = min(best[x], best[x - p] + 1)
    return best[target] if best[target] < INF else -1
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Unbounded coin DP',
  templateName: 'prime-coin-dp',
  title: 'Minimum number of primes to sum to target',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Coin set', text: 'Replace the prime list with another set of allowed parts.' },
    { name: 'Exact count', text: 'Return -1 when the table stays infinite, which the last line already handles.' },
  ],
  patterns: [
    { name: 'Table by value', text: 'Each sum is built from a smaller sum plus one part.' },
    { name: 'Break on size', text: 'Once a prime is larger than the current sum, the remaining primes can be skipped.' },
  ],
};
