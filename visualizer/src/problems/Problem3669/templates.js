// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template searches non-decreasing divisor lists, keeping the one whose max-min gap is smallest.

const SIMILAR = [
  { number: 1399, title: 'Count Largest Group', relation: 'similar_to', pattern: 'group values by a derived number' },
  { number: 2521, title: 'Distinct Prime Factors of Product of Array', relation: 'similar_to', pattern: 'factor-based decomposition of numbers' },
];

const CODE = `def balanced_k_factors(n, k):
    best = None

    def build(remaining, parts, low):
        nonlocal best
        if len(parts) == k - 1:
            last = remaining
            if last >= low:
                cand = parts + [last]
                gap = max(cand) - min(cand)
                if best is None or gap < best[0]:
                    best = (gap, cand)
            return
        d = low
        while d * d <= remaining:        # next divisor, kept non-decreasing
            if remaining % d == 0:
                build(remaining // d, parts + [d], d)
            d += 1

    build(n, [], 1)
    return best[1] if best else []
`;

export const template = {
  category: 'Math',
  pattern: 'Divisor search with a balance score',
  templateName: 'divisor-chain-balance',
  title: 'Balanced K-factor decomposition',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score', text: 'Change the balance score when another measure of spread is wanted.' },
    { name: 'Order', text: 'Keep the search non-decreasing so each factorization is counted once.' },
  ],
  patterns: [
    { name: 'Divisor chain', text: 'Each factor divides the remainder, so the search only tries divisors of what is left.' },
    { name: 'Keep the best', text: 'Each full list is scored, and the one with the smallest spread is kept.' },
  ],
};
