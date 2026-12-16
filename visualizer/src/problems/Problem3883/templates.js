// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a DP over positions with the last digit sum as the state.

const SIMILAR = [
  { number: 1794, title: 'Count Pairs of Equal Substrings With Minimum Difference', relation: 'similar_to', pattern: 'DP over positions carrying the last value as state' },
];

const CODE = `from functools import lru_cache

def count_non_decreasing(digit_sums, limit):
    @lru_cache(maxsize=None)
    def go(i, prev):
        if i == len(digit_sums):
            return 1
        total = 0
        for v in range(prev, limit + 1):
            if digit_sums[i] == v:
                total += go(i + 1, v)
        return total
    return go(0, 0)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Monotone state DP',
  templateName: 'monotone-state-dp',
  title: 'Count non decreasing arrays with given digit sums',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Digit rule', text: 'Change how the digit sum of each value is computed.' },
    { name: 'Monotone rule', text: 'Change the direction if the statement needs non-increasing order.' },
  ],
  patterns: [
    { name: 'Last value state', text: 'The DP carries the last value so the next one must not be smaller.' },
    { name: 'Memoised walk', text: 'Caching the states avoids repeated work.' },
  ],
};
