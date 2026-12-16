// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 118, title: "Pascal's Triangle", relation: "similar_to", pattern: "each row is built from prefix sums of values above" },
  { number: 62, title: "Unique Paths", relation: "similar_to", pattern: "prefix sums of ones count lattice paths" },
];

const CODE = "def nth_value_after_k_seconds(n, k):\n    MOD = 1000000007\n    a = [1] * n\n    for _ in range(k):\n        for i in range(1, n):\n            a[i] = (a[i] + a[i - 1]) % MOD\n    return a[n - 1]\n";

export const template = {
  category: "Math",
  pattern: "Repeated prefix sums",
  templateName: "repeated-prefix-sums",
  title: "Find the N-th Value After K Seconds",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Closed form", text: "The result is a binomial coefficient; compute it with factorials and a modular inverse when k is large." },
    { name: "Different start", text: "Start from another initial array; the same prefix sum step is applied each second." },
    { name: "Modulo", text: "Take every sum modulo the stated number." },
  ],
  patterns: [
    { name: "In-place prefix", text: "Each second replaces every entry by the running total up to it." },
    { name: "Last entry", text: "Only the last position is returned, but all earlier ones feed it." },
    { name: "Edge cases", text: "One position gives one; zero seconds returns the starting value." },
  ],
};
