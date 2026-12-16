// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sum over k-digit ranges. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 233, title: "Number of Digit One", relation: "similar_to", pattern: "digit contributions over a range" },
  { number: 857, title: "Minimum Cost to Hire K Workers", relation: "similar_to", pattern: "sums by ordering" },
];

const CODE = "def sum_k_digit_numbers(l, r, k):\n    MOD = 10**9 + 7\n    m = r - l + 1\n    digit_sum = sum(range(l, r + 1))\n    ways = pow(m, k - 1, MOD)\n    place = (pow(10, k, MOD) - 1) * pow(9, MOD - 2, MOD) % MOD\n    return digit_sum * ways % MOD * place % MOD\n";

export const template = {
  category: "Math",
  pattern: "Sum over k-digit ranges",
  templateName: "sum-k-digit-range",
  title: "Sum of K-Digit Numbers in a Range",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "K digits", text: "Numbers in range with exactly k digits." },
    { name: "Range", text: "Only numbers inside the range count." },
    { name: "Sum", text: "The answer is the total modulo the limit." },
  ],
  patterns: [
    { name: "Digit boundaries", text: "Clip the range to k-digit numbers." },
    { name: "Arithmetic sum", text: "Use the arithmetic series formula." },
  ],
};
