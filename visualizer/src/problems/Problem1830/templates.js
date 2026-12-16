// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 60, title: "Permutation Sequence", relation: "similar_to", pattern: "count arrangements by fixing one position at a time" },
  { number: 1643, title: "Kth Smallest Instructions", relation: "general_pattern", pattern: "walk a grid of choices and count paths by binomials" },
];

const CODE = "def min_ops(s):\n    # each step moves the string toward sorted order by one swap of a block\n    count = 0\n    for ch in s:\n        # count the arrangements that come before the current letter\n        count += ways_below(remaining_counts, ch)\n        remaining_counts[ch] -= 1\n    return count\n";

export const template = {
  category: "Combinatorics",
  pattern: "Rank a string among its permutations",
  templateName: "rank-permutations-count",
  title: "Minimum Number of Operations to Make String Sorted",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Largest first", text: "The rule is driven by the last changed block, so the walk runs from the end." },
    { name: "Repeated letters", text: "Duplicate letters divide the count, so the multinomial is needed." },
    { name: "Output size", text: "The count can be large, so it is kept mod 1e9+7." },
  ],
  patterns: [
    { name: "Rank by counting", text: "Count how many arrangements sort before the current prefix." },
    { name: "Remove a used letter", text: "Each step removes one letter from the pool." },
    { name: "Multinomial", text: "Repeats are handled by dividing factorials." },
  ],
};
