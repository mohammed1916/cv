// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an interval DP over a string with a budget of operations spent on mismatched ends.

const SIMILAR = [
  { number: 516, title: 'Longest Palindromic Subsequence', relation: 'variation_of', pattern: 'interval DP that matches outer characters' },
  { number: 1216, title: 'Valid Palindrome III', relation: 'similar_to', pattern: 'interval DP with a budget of deletions' },
];

const CODE = `from functools import lru_cache

def longest_palindromic_after_k(s, k):
    n = len(s)

    def cyc(a, b):
        d = abs(ord(a) - ord(b))
        return min(d, 26 - d)

    @lru_cache(maxsize=None)
    def best(i, j, budget):
        if i > j:
            return 0
        if i == j:
            return 1
        option = 0
        if s[i] == s[j]:
            option = 2 + best(i + 1, j - 1, budget)
        else:
            cost = cyc(s[i], s[j])
            if cost <= budget:
                option = 2 + best(i + 1, j - 1, budget - cost)
        return max(option, best(i + 1, j, budget), best(i, j - 1, budget))

    return best(0, n - 1, k)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Interval DP with a budget',
  templateName: 'interval-budget-palindrome',
  title: 'Longest palindromic subsequence within an operation budget',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost rule', text: 'Change the cyclic distance when a different change cost applies.' },
    { name: 'Budget', text: 'Change the budget variable to match the total allowed operations.' },
    { name: 'Single letter', text: 'Change the base case when a single letter counts differently.' },
  ],
  patterns: [
    { name: 'Outer ends first', text: 'Matching outer characters decides the next smaller interval.' },
    { name: 'Budget in state', text: 'The remaining budget is part of the memo key.' },
  ],
};
