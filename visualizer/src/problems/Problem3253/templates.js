// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 139, title: "Word Break", relation: "similar_to", pattern: "a prefix DP over pieces" },
  { number: 208, title: "Implement Trie (Prefix Tree)", relation: "general_pattern", pattern: "a trie to match pieces quickly" },
];

const CODE = "def min_cost(word, pieces):\n    n = len(word)\n    INF = float('inf')\n    dp = [0] + [INF] * n\n    for i in range(n):\n        if dp[i] == INF:\n            continue\n        for p, cost in pieces_starting_at(word, i):\n            dp[i + len(p)] = min(dp[i + len(p)], dp[i] + cost)\n    return dp[n] if dp[n] < INF else -1\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Minimum cost cover with a set of pieces",
  templateName: "min-cost-cover-dp",
  title: "Construct String with Minimum Cost (Easy)",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pieces", text: "Each piece has a cost." },
    { name: "Cover", text: "The string must be covered exactly." },
    { name: "Impossible", text: "Return minus one if no cover exists." },
  ],
  patterns: [
    { name: "Prefix DP", text: "Each cut position stores the cheapest way to reach it." },
    { name: "Trie lookup", text: "A trie finds matching pieces fast." },
    { name: "Min over choices", text: "Take the cheapest step." },
  ],
};
