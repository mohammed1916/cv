// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses Mobius inversion: count picks where every value is divisible by d, then combine with the Mobius function.

const SIMILAR = [
  { number: 1250, title: 'Check If It Is a Good Array', relation: 'similar_to', pattern: 'gcd of a set decides a coprime property' },
  { number: 1819, title: 'Number of Different Subsequences GCDs', relation: 'similar_to', pattern: 'counts of values grouped by a divisor' },
];

const CODE = `from math import gcd

def mobius(n):
    result, m, p = 1, n, 2
    while p * p <= m:
        if m % p == 0:
            m //= p
            if m % p == 0:
                return 0                 # a square factor gives zero
            result = -result
        p += 1
    if m > 1:
        result = -result
    return result

def count_coprime_picks(rows, LIMIT):
    # cnt[d]: how many values are divisible by d
    cnt = [0] * (LIMIT + 1)
    for v in rows:
        for d in range(1, LIMIT + 1):
            if v % d == 0:
                cnt[d] += 1
    return sum(mobius(d) * cnt[d] for d in range(1, LIMIT + 1))
`;

export const template = {
  category: 'Math',
  pattern: 'Mobius inversion over divisors',
  templateName: 'mobius-divisor-count',
  title: 'Count ways to choose coprime integers from rows',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bound', text: 'Change LIMIT to the largest value in the input.' },
    { name: 'Condition', text: 'Use the same inversion with a different test when the picks must share another property.' },
  ],
  patterns: [
    { name: 'Count by divisor', text: 'Counting picks that share a divisor gives a sum that the Mobius function can invert.' },
    { name: 'Zero on square', text: 'The Mobius function is zero for numbers with a repeated prime factor.' },
  ],
};
