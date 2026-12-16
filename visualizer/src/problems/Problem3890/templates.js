// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: two cube sums check. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of pairs" },
  { number: 367, title: "Valid Perfect Square", relation: "similar_to", pattern: "bounded search for a root" },
];

const CODE = "def multi_cube_sums(n):\n    ways = {}\n    a = 1\n    while 2 * a ** 3 <= n:\n        b = a\n        while a ** 3 + b ** 3 <= n:\n            s = a ** 3 + b ** 3\n            ways[s] = ways.get(s, 0) + 1\n            b += 1\n        a += 1\n    return sorted(s for s in ways if ways[s] >= 2)\n";

export const template = {
  category: "Math",
  pattern: "Two cube sums check",
  templateName: "two-cube-sums",
  title: "Integers With Multiple Sum of Two Cubes",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Two cubes", text: "A number is the sum of two positive cubes." },
    { name: "Multiple", text: "Count those with several representations." },
    { name: "Range", text: "Only numbers in a range count." },
  ],
  patterns: [
    { name: "Enumerate cubes", text: "Generate cubes up to the bound." },
    { name: "Count pairs", text: "Count representations per number." },
  ],
};
