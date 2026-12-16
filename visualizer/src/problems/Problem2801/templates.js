// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1215, title: "Stepping Numbers", relation: "similar_to", pattern: "count numbers whose neighbour digits differ by one" },
  { number: 902, title: "Numbers At Most N Given Digit Set", relation: "general_pattern", pattern: "digit by digit count with a tight flag" },
];

const CODE = "def count_stepping(x):\n    # memo over (position, previous digit, tight, started)\n    digits = str(x)\n    @lru_cache(None)\n    def go(pos, prev, tight, started):\n        if pos == len(digits):\n            return 1 if started else 0\n        total = 0\n        top = int(digits[pos]) if tight else 9\n        for d in range(0, top + 1):\n            if not started and d == 0:\n                total += go(pos + 1, None, False, False)\n            elif prev is None or abs(d - prev) == 1:\n                total += go(pos + 1, d, tight and d == top, True)\n        return total\n    return go(0, None, True, False)\n";

export const template = {
  category: "Digit DP",
  pattern: "Count digit sequences with adjacent steps",
  templateName: "digit-dp-stepping",
  title: "Count Stepping Numbers in Range",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Neighbour rule", text: "Each adjacent pair of digits must differ by exactly one." },
    { name: "Tight", text: "The tight flag keeps the prefix at or below the bound." },
    { name: "Leading zeros", text: "A zero before the first digit is not a digit." },
  ],
  patterns: [
    { name: "Memoised search", text: "Cache a state the first time it is seen." },
    { name: "Digit DP state", text: "Position, last digit, limit and start flags make the state." },
    { name: "Bound by prefix", text: "Counting up to x uses its digits as limits." },
  ],
};
