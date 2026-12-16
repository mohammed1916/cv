// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: collect coins from the best end. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1686, title: "Stone Game VI", relation: "similar_to", pattern: "take from the best end each turn" },
  { number: 877, title: "Stone Game", relation: "similar_to", pattern: "two players take from the ends" },
];

const CODE = "def maximum_coin_collection(lanes):\n    NEG = float('-inf')\n    n = len(lanes[0])\n    best = NEG\n    for entry in range(n):\n        dp = [[NEG] * 3 for _ in range(2)]\n        dp[0][0] = 0\n        for mile in range(entry, n):\n            relaxed = [row[:] for row in dp]\n            for lane in range(2):\n                for used in range(1, 3):\n                    relaxed[lane][used] = max(dp[lane][used], dp[1 - lane][used - 1])\n            dp = relaxed\n            for lane in range(2):\n                for used in range(3):\n                    dp[lane][used] += lanes[lane][mile]\n            best = max(best, max(max(row) for row in dp))\n    return best\n";

export const template = {
  category: "Greedy",
  pattern: "Collect coins from the best end",
  templateName: "collect-coins-best-end",
  title: "Maximum Coin Collection",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Coins", text: "Each coin is collected from one end." },
    { name: "Maximum", text: "The answer is the largest total collected." },
    { name: "Empty", text: "An empty input gives 0." },
  ],
  patterns: [
    { name: "Greedy end choice", text: "Take the more valuable end each step." },
    { name: "Track totals", text: "Keep a running total." },
  ],
};
