// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 139, title: "Word Break", relation: "general_pattern", pattern: "a cache of solved subproblems" },
  { number: 509, title: "Fibonacci Number", relation: "general_pattern", pattern: "a recursive rule with memo" },
];

const CODE = "def apply(text, rules):\n    @lru_cache(None)\n    def expand(token):\n        if token not in rules:\n            return token\n        return ''.join(expand(t) for t in rules[token])\n    return ''.join(expand(t) for t in text)\n";

export const template = {
  category: "Memoization",
  pattern: "Recursive substitution with a cache",
  templateName: "memo-recursive-substitute",
  title: "Apply Substitutions",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rule", text: "Each token expands to a fixed sequence." },
    { name: "Cache", text: "A solved token is reused." },
    { name: "Output", text: "The full text is joined." },
  ],
  patterns: [
    { name: "Recursive expansion", text: "Expand each token into its parts." },
    { name: "Memoised result", text: "Store each expansion." },
    { name: "Base case", text: "A plain token stops." },
  ],
};
