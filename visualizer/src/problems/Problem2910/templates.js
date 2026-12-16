// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 169, title: "Majority Element", relation: "similar_to", pattern: "count frequencies of values" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "use a map of seen values" },
];

const CODE = "def min_groups(nums):\n    freq = Counter(nums)\n    best = float('inf')\n    for size in sorted(set(freq.values())):\n        groups = sum(ceil(c / size) for c in freq.values())\n        best = min(best, groups)\n    return best\n";

export const template = {
  category: "Hash Map",
  pattern: "Count frequencies then minimum groups",
  templateName: "frequency-min-groups",
  title: "Minimum Number of Groups to Create a Valid Assignment",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Frequency", text: "Each value must be counted." },
    { name: "Group size", text: "Groups can differ by at most one in size." },
    { name: "Minimum", text: "The answer is the smallest total group count." },
  ],
  patterns: [
    { name: "Count then choose", text: "Count values, then try each size." },
    { name: "Ceiling", text: "Groups round up." },
    { name: "Enumerate sizes", text: "Only the frequency values need trying." },
  ],
};
