// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 179, title: "Largest Number", relation: "general_pattern", pattern: "sort by a custom comparison" },
  { number: 905, title: "Sort Array By Parity", relation: "general_pattern", pattern: "partition values into groups then sort each" },
];

const CODE = "def smallest_by_swaps(nums, limit):\n    order = sorted(range(len(nums)), key=lambda i: nums[i])\n    out = nums[:]\n    group = [order[0]]\n    for prev, cur in zip(order, order[1:]):\n        if nums[cur] - nums[prev] <= limit:\n            group.append(cur)       # reachable by swaps\n        else:\n            fill_group_in_sorted(out, group, nums)\n            group = [cur]\n    fill_group_in_sorted(out, group, nums)\n    return out\n";

export const template = {
  category: "Sorting",
  pattern: "Sort inside swap groups",
  templateName: "sort-swap-groups",
  title: "Make Lexicographically Smallest Array by Swapping Elements",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Swap limit", text: "Two values swap when their gap is at most the limit." },
    { name: "Groups", text: "Values that chain together form one group." },
    { name: "Fill", text: "Each group is sorted into its own positions." },
  ],
  patterns: [
    { name: "Connected chains", text: "Sort the values, then cut where the gap is too big." },
    { name: "Positions kept", text: "Each group keeps its index set." },
    { name: "Greedy fill", text: "Smallest value goes to the smallest index." },
  ],
};
