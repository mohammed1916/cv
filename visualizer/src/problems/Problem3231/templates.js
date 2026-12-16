// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 300, title: "Longest Increasing Subsequence", relation: "similar_to", pattern: "piles or tails kept in sorted order" },
  { number: 354, title: "Russian Doll Envelopes", relation: "general_pattern", pattern: "sort, then use a sorted tail list" },
];

const CODE = "from bisect import bisect_right\n\ndef min_removals(nums):\n    piles = []                       # top card of each increasing run\n    for v in nums:\n        i = bisect_right(piles, v)   # first pile that can take v\n        if i == len(piles):\n            piles.append(v)\n        else:\n            piles[i] = v\n    return len(piles)\n";

export const template = {
  category: "Patience Sorting",
  pattern: "Greedy piles by binary search",
  templateName: "patience-piles-search",
  title: "Minimum Number of Increasing Subsequence to Be Removed",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Increasing run", text: "A run continues when the next value is larger." },
    { name: "Pile", text: "Each pile holds the top card of one run." },
    { name: "Result", text: "The number of piles is the answer." },
  ],
  patterns: [
    { name: "Patience sorting", text: "Place each value on the first pile it fits." },
    { name: "Binary search", text: "The pile is found in log time." },
    { name: "Sorted tops", text: "Pile tops stay in sorted order." },
  ],
};
