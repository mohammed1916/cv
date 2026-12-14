// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def count_distinct_ways(word1, word2, target):\n    MOD = 10 ** 9 + 7\n    n1, n2 = len(word1), len(word2)\n    states = {(0, 0): 1}\n    for ch in target:\n        nxt = {}\n        for (i, j), c in states.items():\n            for x in range(i, n1):\n                if word1[x] == ch:\n                    nxt[(x + 1, j)] = (nxt.get((x + 1, j), 0) + c) % MOD\n            for y in range(j, n2):\n                if word2[y] == ch:\n                    nxt[(i, y + 1)] = (nxt.get((i, y + 1), 0) + c) % MOD\n        states = nxt\n    return sum(c for (i, j), c in states.items() if i > 0 and j > 0) % MOD\n";

export const template = {
  category: "String",
  pattern: "String + Bit Manipulation",
  templateName: "count-distinct-ways-to-form-target-from-two-strings",
  title: "Count Distinct Ways to Form Target from Two Strings",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Track how many ways reach each pair of next-free indices in the two words, one target character at a time." }],
};
