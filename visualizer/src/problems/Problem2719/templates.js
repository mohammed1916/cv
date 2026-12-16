// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def count_integers(num1, num2, min_sum, max_sum):\n    MOD = 10 ** 9 + 7\n    width = len(num2)\n    ways = [[0] * (9 * width + 1) for _ in range(width + 1)]\n    ways[0][0] = 1\n    for k in range(1, width + 1):\n        for s in range(9 * k + 1):\n            ways[k][s] = sum(ways[k - 1][s - d] for d in range(10) if 0 <= s - d <= 9 * (k - 1))\n\n    def count(x):\n        digits = [int(c) for c in x.zfill(width)]\n        total = 0\n        prefix = 0\n        for i, d in enumerate(digits):\n            rest = width - i - 1\n            for e in range(d):\n                base = prefix + e\n                for t in range(max(0, min_sum - base), max_sum - base + 1):\n                    if t <= 9 * rest:\n                        total += ways[rest][t]\n            prefix += d\n        if min_sum <= prefix <= max_sum:\n            total += 1\n        return total\n\n    fits = min_sum <= sum(int(c) for c in num1) <= max_sum\n    return (count(num2) - count(num1) + (1 if fits else 0)) % MOD\n";

export const template = {
  category: "Math",
  pattern: "Math + Digit DP",
  templateName: "count-of-integers",
  title: "Count of Integers",
  similarProblems: [
    { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'count numbers up to a bound digit by digit' },
    { number: 2376, title: 'Count Special Integers', relation: 'similar_to', pattern: 'digit DP over a bound with a per-number condition' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Other digit condition', text: 'Replace the digit-sum range with another condition, such as no repeated digit, by changing the state.' },
    { name: 'Single bound', text: 'Count from 1 up to one bound, then use the difference of two such counts for a range.' },
  ],
  patterns: [{ name: 'Core idea', text: "Count integers up to each bound by digit DP over digit sums, then subtract the lower bound from the upper bound and add it back." }],
};
