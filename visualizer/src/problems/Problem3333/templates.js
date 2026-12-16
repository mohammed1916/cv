// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 91, title: "Decode Ways", relation: "similar_to", pattern: "count splits with a running DP" },
  { number: 1220, title: "Count Vowels Permutation", relation: "general_pattern", pattern: "count sequences by state" },
];

const CODE = "def original_strings(word, k):\n    runs = [len(list(g)) for _, g in groupby(word)]\n    total = 1\n    for r in runs:\n        total = total * r % MOD\n    # subtract strings with fewer than k letters\n    return count_at_least(runs, k) % MOD\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Count strings with a shrink count",
  templateName: "typed-string-count-dp",
  title: "Find the Original Typed String II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Runs", text: "Each run of equal letters can shrink." },
    { name: "Total", text: "The product of run lengths gives all originals." },
    { name: "Minimum length", text: "Strings shorter than k are removed." },
  ],
  patterns: [
    { name: "Run lengths", text: "Group equal letters first." },
    { name: "Product rule", text: "Choices multiply across runs." },
    { name: "Prefix sums", text: "Subtract the short cases with prefix sums." },
  ],
};
