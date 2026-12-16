// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: nearest equal triple positions. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of matching values" },
  { number: 219, title: "Contains Duplicate II", relation: "similar_to", pattern: "nearby equal values" },
];

const CODE = "def minimum_distance(nums):\n    positions = {}\n    for idx, value in enumerate(nums):\n        positions.setdefault(value, []).append(idx)\n    best = -1\n    for idxs in positions.values():\n        for t in range(len(idxs) - 2):\n            dist = 2 * (idxs[t + 2] - idxs[t])\n            if best == -1 or dist < best:\n                best = dist\n    return best\n";

export const template = {
  category: "Hash Table",
  pattern: "Nearest equal triple positions",
  templateName: "nearest-equal-triple",
  title: "Minimum Distance Between Three Equal Elements I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Equal triple", text: "Three positions hold the same value." },
    { name: "Distance", text: "The distance is the span of the three positions." },
    { name: "Minimum", text: "The answer is the smallest span." },
  ],
  patterns: [
    { name: "Positions per value", text: "Store the positions of each value." },
    { name: "Scan triples", text: "Compare adjacent triples of positions." },
  ],
};
