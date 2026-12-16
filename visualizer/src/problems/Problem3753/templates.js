// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: digit sums over a range. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 902, title: "Numbers At Most N Given Digit Set", relation: "similar_to", pattern: "digit by digit count" },
  { number: 233, title: "Number of Digit One", relation: "similar_to", pattern: "digit contributions" },
];

const CODE = "def total_waviness_large(num1, num2):\n    def W(N):\n        if N < 0:\n            return 0\n        digits = [int(ch) for ch in str(N)]\n        L = len(digits)\n        memo = {}\n\n        def go(pos, prev, last, tight, started):\n            if pos == L:\n                return (1, 0)\n            key = (pos, prev, last, tight, started)\n            if key in memo:\n                return memo[key]\n            hi = digits[pos] if tight else 9\n            cnt = 0\n            total = 0\n            for d in range(0, hi + 1):\n                nt = tight and d == hi\n                if not started and d == 0:\n                    c, s = go(pos + 1, -1, 0, nt, False)\n                    cnt += c\n                    total += s\n                    continue\n                sign = 0\n                turn = 0\n                if started:\n                    sign = (d > prev) - (d < prev)\n                    if last != 0 and sign != 0 and sign != last:\n                        turn = 1\n                c, s = go(pos + 1, d, sign, nt, True)\n                cnt += c\n                total += s + turn * c\n            memo[key] = (cnt, total)\n            return memo[key]\n\n        return go(0, -1, 0, True, False)[1]\n\n    return W(num2) - W(num1 - 1)\n";

export const template = {
  category: "Digit DP",
  pattern: "Digit sums over a range",
  templateName: "digit-dp-waviness",
  title: "Total Waviness of Numbers in Range II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Waviness", text: "A number's waviness counts peaks and valleys in its digits." },
    { name: "Range", text: "Count over an inclusive range." },
    { name: "Total", text: "The answer sums waviness over the range." },
  ],
  patterns: [
    { name: "Digit states", text: "Track previous digit and whether the number is tight." },
    { name: "Memoise", text: "Cache states to reuse counts." },
  ],
};
