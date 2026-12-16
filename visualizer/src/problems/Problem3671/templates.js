// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps, for each end index, the number of increasing subsequences for every GCD value.

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'variation_of', pattern: 'best increasing chain ending at each index' },
  { number: 1819, title: 'Number of Different Subsequences GCDs', relation: 'similar_to', pattern: 'track GCD values of subsequences' },
];

const CODE = `from math import gcd

def sum_beautiful_subsequences(nums):
    MOD = 10**9 + 7
    ends = []                            # ends[i]: {gcd: count} for subsequences ending at i
    total = 0
    for i, x in enumerate(nums):
        here = {x: 1}                    # the subsequence made of x alone
        for j in range(i):
            if nums[j] < x:              # only a strictly increasing extension
                for g, c in ends[j].items():
                    ng = gcd(g, x)
                    here[ng] = (here.get(ng, 0) + c) % MOD
        ends.append(here)
        total = (total + sum(g * c for g, c in here.items())) % MOD
    return total
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Increasing chains with a GCD state',
  templateName: 'increasing-gcd-state',
  title: 'Sum of beautiful subsequences',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Ordering', text: 'Change the comparison when the subsequence must be non-decreasing or decreasing.' },
    { name: 'Score', text: 'Change the value added for each subsequence when the score is not the GCD.' },
  ],
  patterns: [
    { name: 'State per end', text: 'Each end index keeps counts for every GCD it can have.' },
    { name: 'Extend by GCD', text: 'Adding a larger value updates the GCD of every chain it extends.' },
  ],
};
