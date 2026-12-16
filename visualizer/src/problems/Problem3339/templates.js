// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1220, title: "Count Vowels Permutation", relation: "similar_to", pattern: "dp with the last choice as the state" },
  { number: 790, title: "Domino and Tromino Tiling", relation: "similar_to", pattern: "dp with a small last state" },
];

const CODE = "def count_k_even(n, m, k):\n    MOD = 1000000007\n    evens = m // 2\n    odds = m - evens\n    if k >= n:\n        return 0\n    ev = [0] * (k + 1)\n    od = [0] * (k + 1)\n    ev[0] = evens\n    od[0] = odds\n    for _ in range(2, n + 1):\n        new_ev = [0] * (k + 1)\n        new_od = [0] * (k + 1)\n        for c in range(k + 1):\n            if c >= 1:\n                new_ev[c] = (new_ev[c] + ev[c - 1] * evens) % MOD\n            new_ev[c] = (new_ev[c] + od[c] * evens) % MOD\n            new_od[c] = (ev[c] + od[c]) * odds % MOD\n        ev, od = new_ev, new_od\n    return (ev[k] + od[k]) % MOD\n";

export const template = {
  category: "Math",
  pattern: "Math + Dynamic Programming",
  templateName: "find-the-number-of-k-even-arrays",
  title: "Find the Number of K-Even Arrays",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Parity classes", text: "Count even and odd values separately, since only parity matters." },
    { name: "Adjacent rule", text: "Change what counts as a pair of equal-parity neighbours." },
    { name: "Modulo", text: "Take every sum modulo the stated number." },
  ],
  patterns: [
    { name: "State by last parity", text: "The state is length, number of equal pairs so far and the last parity." },
    { name: "Choices per step", text: "Each parity class offers the count of values of that parity." },
  ],
};
