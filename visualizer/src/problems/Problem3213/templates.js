// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: cheapest segmentation with words. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 139, title: "Word Break", relation: "similar_to", pattern: "segment a string with words" },
  { number: 140, title: "Word Break II", relation: "similar_to", pattern: "all segmentations of a string" },
];

const CODE = "def minimum_cost(target, words, costs):\n    INF = float('inf')\n    best = [INF] * (len(target) + 1)\n    best[0] = 0\n    for i in range(len(target)):\n        if best[i] == INF:\n            continue\n        for word, cost in zip(words, costs):\n            if target.startswith(word, i):\n                best[i + len(word)] = min(best[i + len(word)], best[i] + cost)\n    return best[-1] if best[-1] != INF else -1\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Cheapest segmentation with words",
  templateName: "cheapest-segmentation-words",
  title: "Construct String with Minimum Cost",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Segments", text: "The string is cut into pieces that each match a word." },
    { name: "Cost", text: "Each word has a cost." },
    { name: "Impossible", text: "If no cut works, the answer is -1." },
  ],
  patterns: [
    { name: "Best cost per prefix", text: "Store the minimum cost to reach each prefix." },
    { name: "Try each word", text: "From each position check each word." },
  ],
};
