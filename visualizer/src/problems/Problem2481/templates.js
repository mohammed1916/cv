// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1922, title: "Count Good Numbers", relation: "general_pattern", pattern: "a closed form from parity of positions" },
  { number: 50, title: "Pow(x, n)", relation: "general_pattern", pattern: "fast power for a repeated pattern" },
];

const CODE = "def min_cuts(n):\n    if n == 1:\n        return 0          # no cut needed\n    if n % 2 == 0:\n        return n // 2    # each diameter cut covers two sides\n    return n               # odd count needs one cut per side\n";

export const template = {
  category: "Math",
  pattern: "Cuts by symmetry of a circle",
  templateName: "circle-cut-symmetry",
  title: "Minimum Cuts to Divide a Circle",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Even count", text: "Diameters pair the sides, so half the count is enough." },
    { name: "Odd count", text: "No diameter works, so each side needs its own cut." },
    { name: "One piece", text: "A single piece needs no cut." },
  ],
  patterns: [
    { name: "Symmetry", text: "Use the circle symmetry to pair cuts." },
    { name: "Parity check", text: "The answer depends on whether n is even." },
    { name: "Small cases", text: "Check n equal to 1 first." },
  ],
};
