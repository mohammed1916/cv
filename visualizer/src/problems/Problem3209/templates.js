// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 201, title: "Bitwise AND of Numbers Range", relation: "general_pattern", pattern: "AND drops bits as more values join" },
  { number: 327, title: "Count of Range Sum", relation: "general_pattern", pattern: "count ranges with a running value" },
];

const CODE = "def count_and_k(nums, k):\n    total = 0\n    current = {}             # AND value -> how many subarrays end here\n    for v in nums:\n        nxt = {v: 1}\n        for val, cnt in current.items():\n            nxt[val & v] = nxt.get(val & v, 0) + cnt\n        total += nxt.get(k, 0)\n        current = nxt\n    return total\n";

export const template = {
  category: "Bit Manipulation",
  pattern: "AND over subarrays with a shrinking set",
  templateName: "and-subarray-count",
  title: "Number of Subarrays With AND Value of K",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "AND", text: "Adding a value can only clear bits." },
    { name: "Distinct values", text: "Only a few AND values appear for each end." },
    { name: "Count", text: "Count subarrays whose AND equals k." },
  ],
  patterns: [
    { name: "Distinct states", text: "Track the values that show up, not every subarray." },
    { name: "Merge equal keys", text: "Equal values add their counts." },
    { name: "Right end", text: "Each new value extends all earlier subarrays." },
  ],
};
