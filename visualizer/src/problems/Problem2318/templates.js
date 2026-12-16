// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1220, title: "Count Vowels Permutation", relation: "similar_to", pattern: "count sequences by the last symbol" },
  { number: 790, title: "Domino and Tromino Tiling", relation: "general_pattern", pattern: "count tilings with a small state" },
];

const CODE = "def roll_sequences(n):\n    # state: the last two dice faces that matter\n    ways = {(a, b): 1 for a in range(6) for b in range(6) if a != b}\n    for _ in range(n - 2):\n        nxt = defaultdict(int)\n        for (a, b), c in ways.items():\n            for d in range(6):\n                if valid(a, b, d):\n                    nxt[(b, d)] += c\n        ways = nxt\n    return sum(ways.values()) % MOD\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Last-state transitions",
  templateName: "last-state-transition-dp",
  title: "Number of Distinct Roll Sequences",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Gap rule", text: "A face cannot repeat within the last two rolls." },
    { name: "Short inputs", text: "Sequences of length one or two need no state." },
    { name: "Count mod", text: "The count is taken modulo 1e9+7." },
  ],
  patterns: [
    { name: "Recent state", text: "Only the last two faces decide the next choice." },
    { name: "Transition sum", text: "Each new roll adds the counts from valid previous states." },
    { name: "Fixed alphabet", text: "Six faces keep the state space small." },
  ],
};
