// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a counting DP over gcd values: keep, for each possible gcd, the number of subsequences that reach it.

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Count subsequences by gcd state',
  templateName: 'gcd-state-dp',
  title: 'Find the number of subsequences with equal GCD',
  similarProblems: [
    { number: 1819, title: 'Number of Different Subsequences GCDs', relation: 'similar_to', pattern: 'gcd states over subsequences' },
    { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'similar_to', pattern: 'gcd of values in an array' },
  ],
  code: `from math import gcd
from collections import defaultdict

def equal_gcd_pairs(nums):
    MOD = 10**9 + 7
    # ways[(g1, g2)] = number of subsequence pairs with gcds g1 and g2 so far
    ways = defaultdict(int)
    ways[(0, 0)] = 1
    for x in nums:
        new = defaultdict(int, ways)
        for (g1, g2), c in ways.items():
            new[(gcd(g1, x), g2)] = (new[(gcd(g1, x), g2)] + c) % MOD
            new[(g1, gcd(g2, x))] = (new[(g1, gcd(g2, x))] + c) % MOD
        ways = new
    return sum(c for (g1, g2), c in ways.items() if g1 == g2 and g1 > 0) % MOD
`,
  commonChanges: [
    { name: 'Pair count', text: 'With three or more sequences, add another gcd state for each.' },
  ],
  patterns: [
    { name: 'GCD state', text: 'The gcd of a sequence is a state that shrinks as elements are added.' },
  ],
};
