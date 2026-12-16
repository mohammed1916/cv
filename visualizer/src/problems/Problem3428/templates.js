// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is sorting values, then summing pair contributions with prefix sums of binomial counts.

const SIMILAR = [
  { number: 1498, title: 'Number of Subsequences That Satisfy the Given Sum Condition', relation: 'similar_to', pattern: 'sort, fix the smallest end, count the valid larger ends with powers of two' },
  { number: 2254, title: 'Count Subsequences With Min and Max', relation: 'similar_to', pattern: 'fix the extremes and count the ways to fill the middle' },
];

const CODE = `from math import comb

def min_max_sum_of_subsequences(values, k, MOD=10**9 + 7):
    a = sorted(values)
    n = len(a)
    total = 0
    for i in range(n):
        for j in range(i, n):
            # i and j are the minimum and maximum of a subsequence of size at most k
            inside = j - i - 1
            ways = sum(comb(inside, t) for t in range(0, k - 1)) if inside >= 0 else 0
            total = (total + (a[i] + a[j]) * (ways if i != j else 1)) % MOD
    return total
`;

export const template = {
  category: 'Combinatorics',
  pattern: 'Sorted extremes times binomial counts',
  templateName: 'sorted-extremes-binomial',
  title: 'Sum of min and max over bounded subsequences',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Size limit', text: 'Change the range of the binomial sum to match the size limit.' },
    { name: 'Aggregate', text: 'Replace the sum of extremes with a product or a maximum to match the required result.' },
    { name: 'Modulus', text: 'Keep a modulo in every addition and multiplication.' },
  ],
  patterns: [
    { name: 'Sort then pair ends', text: 'Each sorted pair fixes the minimum and maximum of a group.' },
    { name: 'Prefix sums', text: 'Prefix sums of binomial counts replace the inner loop when the input is large.' },
  ],
};
