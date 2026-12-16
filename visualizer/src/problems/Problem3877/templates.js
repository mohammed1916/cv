// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: remove bits to match xor. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 136, title: "Single Number", relation: "similar_to", pattern: "XOR of values" },
  { number: 191, title: "Number of 1 Bits", relation: "similar_to", pattern: "bit counts" },
];

const CODE = "def min_removals_target_xor(nums, target):\n    reach = {0: 0}\n    for v in nums:\n        for x, c in list(reach.items()):\n            nx = x ^ v\n            if nx not in reach or reach[nx] < c + 1:\n                reach[nx] = c + 1\n    if target in reach:\n        return len(nums) - reach[target]\n    return -1\n";

export const template = {
  category: "Bit Manipulation",
  pattern: "Remove bits to match XOR",
  templateName: "remove-bits-target-xor",
  title: "Minimum Removals to Achieve Target XOR",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Removal", text: "Removing a value changes the XOR." },
    { name: "Target", text: "The XOR must match the target." },
    { name: "Minimum", text: "The answer is the fewest removals." },
  ],
  patterns: [
    { name: "XOR state", text: "Track the XOR of kept values." },
    { name: "Count removals", text: "Count the smallest set removed." },
  ],
};
