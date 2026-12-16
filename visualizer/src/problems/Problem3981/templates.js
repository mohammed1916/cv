// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def count_distinct_ways(word1, word2, target):\n    MOD = 10 ** 9 + 7\n    n1, n2 = len(word1), len(word2)\n    states = {(0, 0): 1}\n    for ch in target:\n        nxt = {}\n        for (i, j), c in states.items():\n            for x in range(i, n1):\n                if word1[x] == ch:\n                    nxt[(x + 1, j)] = (nxt.get((x + 1, j), 0) + c) % MOD\n            for y in range(j, n2):\n                if word2[y] == ch:\n                    nxt[(i, y + 1)] = (nxt.get((i, y + 1), 0) + c) % MOD\n        states = nxt\n    return sum(c for (i, j), c in states.items() if i > 0 and j > 0) % MOD\n";

export const template = {
  category: "String",
  pattern: "String + Bit Manipulation",
  templateName: "count-distinct-ways-to-form-target-from-two-strings",
  title: "Count Distinct Ways to Form Target from Two Strings",
  similarProblems: [
    { number: 1639, title: "Number of Ways to Form a Target String Given a Dictionary", relation: "similar_to", pattern: "count ways to build a target letter by letter from positions" },
    { number: 115, title: "Distinct Subsequences", relation: "similar_to", pattern: "count ways to match a target inside a source string" },
    { number: 97, title: "Interleaving String", relation: "similar_to", pattern: "two source strings feed one target in order" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Many words", text: "With more than two words, the state grows to one next-free index per word; keep it small or switch to a table per word." },
    { name: "Both words required", text: "Here a way must use at least one letter from each word. Drop that final check if either source may be unused." },
    { name: "Modulus", text: "Reduce every addition modulo the given prime so counts stay small." },
  ],
  patterns: [
    { name: "Pair of positions", text: "The state is how far each word has been consumed; a target letter extends one of them." },
    { name: "Layer by target letter", text: "Process the target one letter at a time and rebuild the state map for the next letter." },
    { name: "Final filter", text: "Sum only states where both words were used." },
  ],
};
