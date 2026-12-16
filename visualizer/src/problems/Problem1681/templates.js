// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 698, title: "Partition to K Equal Sum Subsets", relation: "general_pattern", pattern: "a bitmask marks which items are used" },
  { number: 1879, title: "Minimum XOR Sum of Two Arrays", relation: "similar_to", pattern: "DP over a mask of used positions" },
];

const CODE = "def min_incompatibility(nums, k):\n    size = len(nums) // k\n    best = {}\n    for mask in range(1 << len(nums)):\n        if popcount(mask) == size and valid(mask):\n            best[mask] = spread(mask)\n    dp = {0: 0}\n    for _ in range(k):\n        nxt = {}\n        for used, cost in dp.items():\n            pick the lowest free bit, then try each group that holds it\n        dp = nxt\n    return dp[full]\n";

export const template = {
  category: "Bitmask DP",
  pattern: "Subset masks over groups",
  templateName: "bitmask-subset-groups",
  title: "Minimum Incompatibility",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Group size", text: "Every group has the same size, so only masks of that size count." },
    { name: "Valid group", text: "A group may not repeat a value." },
    { name: "Lowest free bit", text: "Pick the lowest unused element first to avoid repeats." },
  ],
  patterns: [
    { name: "Mask as a set", text: "Each bit says whether an element is used." },
    { name: "Precompute subsets", text: "Score every valid group once, then combine them." },
    { name: "Lowest bit rule", text: "Forcing the lowest bit removes duplicate orderings." },
  ],
};
