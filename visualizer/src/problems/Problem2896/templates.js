// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1318, title: "Minimum Flips to Make a OR b Equal to c", relation: "general_pattern", pattern: "count bit flips with a small state" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "track a pending pair" },
];

const CODE = "def min_operations(s, t, x):\n    diff = [i for i in range(len(s)) if s[i] != t[i]]\n    if len(diff) % 2:\n        return -1\n    # pairs of neighbours cost 1; other pairs cost x\n    dp = [0, 0]\n    for i in range(len(diff)):\n        pick the cheaper of pairing with the next or with an earlier mismatch\n    return dp[0]\n";

export const template = {
  category: "String",
  pattern: "Flip-cost dynamic programming",
  templateName: "flip-cost-dp",
  title: "Apply Operations to Make Two Strings Equal",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Mismatch", text: "Only positions that differ need a flip." },
    { name: "Pair cost", text: "Two neighbouring mismatches cost one step." },
    { name: "Odd count", text: "An odd number of mismatches cannot be fixed." },
  ],
  patterns: [
    { name: "State for open flip", text: "Track whether a flip is still waiting for a partner." },
    { name: "Greedy pairing", text: "Pair neighbours first." },
    { name: "Parity check", text: "Odd counts fail at once." },
  ],
};
