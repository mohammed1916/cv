// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: unlocked indices for sorting. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 581, title: "Shortest Unsorted Continuous Subarray", relation: "similar_to", pattern: "find the part that breaks order" },
  { number: 2080, title: "Range Frequency Queries", relation: "similar_to", pattern: "ranges around each index" },
];

const CODE = "def min_unlocked_indices(nums, locked):\n    n = len(nums)\n    first = {2: n, 3: n}\n    last = {1: -1, 2: -1}\n    for i, v in enumerate(nums):\n        if v in first and first[v] == n:\n            first[v] = i\n        if v in last:\n            last[v] = i\n    if first[3] < last[1]:\n        return -1\n    unlocks = 0\n    for i in range(n):\n        required = first[2] <= i < last[1] or first[3] <= i < last[2]\n        if required and locked[i] == 1:\n            unlocks += 1\n    return unlocks\n";

export const template = {
  category: "Greedy",
  pattern: "Unlocked indices for sorting",
  templateName: "unlocked-indices-sorting",
  title: "Minimum Unlocked Indices to Sort Nums",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Sorted", text: "The array must be sorted in place." },
    { name: "Locked index", text: "Some indices cannot be used." },
    { name: "Minimum", text: "The answer is the fewest unlocked indices needed." },
  ],
  patterns: [
    { name: "Find breaks", text: "Mark positions where order breaks." },
    { name: "Cover the breaks", text: "Choose the smallest unlocked set that covers them." },
  ],
};
