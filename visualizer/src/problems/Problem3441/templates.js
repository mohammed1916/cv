// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: lexicographically best caption. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of a complement" },
  { number: 767, title: "Reorganize String", relation: "similar_to", pattern: "grouping with a rule" },
];

const CODE = "def min_cost_good_caption(caption):\n    n = len(caption)\n    if n < 3:\n        return \"\"\n    memo = {}\n\n    def best(i, last, run):\n        if i == n:\n            return (0, \"\") if run == 3 else None\n        key = (i, last, run)\n        if key in memo:\n            return memo[key]\n        choice = None\n        for d in \"abcdefghijklmnopqrstuvwxyz\":\n            if run and run < 3 and d != last:\n                continue\n            nxt = best(i + 1, d, min(run + 1, 3) if d == last else 1)\n            if nxt is None:\n                continue\n            cand = (abs(ord(d) - ord(caption[i])) + nxt[0], d + nxt[1])\n            if choice is None or cand < choice:\n                choice = cand\n        memo[key] = choice\n        return choice\n\n    return best(0, \"\", 0)[1]\n";

export const template = {
  category: "Greedy",
  pattern: "Lexicographically best caption",
  templateName: "lex-best-caption",
  title: "Minimum Cost Good Caption",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Caption", text: "Each letter is grouped into runs of the same letter." },
    { name: "Good caption", text: "Runs must reach a minimum length." },
    { name: "Cost", text: "Each change costs a fixed amount." },
  ],
  patterns: [
    { name: "Build runs", text: "Form runs of at least the minimum length." },
    { name: "Pick the smallest", text: "Choose the lexicographically smallest candidate." },
  ],
};
