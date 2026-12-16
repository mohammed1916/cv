// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sieve and scan: mark primes up to the maximum, then take the gap between the first and last primes.

const SIMILAR = [
  { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'sieve of Eratosthenes up to a bound' },
];

const CODE = `def maximum_prime_difference(nums):
    top = max(nums)
    is_prime = [False, False] + [True] * (top - 1)
    for p in range(2, int(top ** 0.5) + 1):
        if is_prime[p]:
            for m in range(p * p, top + 1, p):
                is_prime[m] = False
    indices = [i for i, v in enumerate(nums) if is_prime[v]]
    return indices[-1] - indices[0] if indices else 0
`;

export const template = {
  category: 'Number Theory',
  pattern: 'Sieve then first and last hit',
  templateName: 'sieve-first-last',
  title: 'Maximum prime difference',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bound', text: 'Size the sieve to the largest value in the input.' },
    { name: 'Pick rule', text: 'Change the index rule when the answer uses the largest gap instead of the span.' },
  ],
  patterns: [
    { name: 'Sieve once', text: 'One sieve answers every primality query.' },
    { name: 'Extremes of matches', text: 'The span is decided by the first and last matching index.' },
  ],
};
