// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: group into equal distinct sets. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1296, title: "Divide Array in Sets of K Consecutive Numbers", relation: "similar_to", pattern: "greedy grouping of counts" },
  { number: 846, title: "Hand of Straights", relation: "similar_to", pattern: "groups of consecutive values" },
];

const CODE = "def can_partition(nums, k):\n    if len(nums) % k != 0:\n        return False\n    groups = len(nums) // k\n    counts = Counter(nums)\n    for value, count in counts.items():\n        if count > groups:\n            return False\n    return True\n";

export const template = {
  category: "Hash Table",
  pattern: "Group into equal distinct sets",
  templateName: "distinct-groups-k",
  title: "Partition Array Into K-Distinct Groups",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Groups", text: "Each group has exactly k distinct values." },
    { name: "Feasible", text: "The array splits only when group counts fit." },
    { name: "Impossible", text: "If a value repeats too often, the answer is false." },
  ],
  patterns: [
    { name: "Count values", text: "Count how often each value appears." },
    { name: "Greedy groups", text: "Fill groups with the most frequent values first." },
  ],
};
