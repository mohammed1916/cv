// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: shift cost from prefix counts. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 72, title: "Edit Distance", relation: "similar_to", pattern: "cost of changing one string to another" },
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of matching values" },
];

const CODE = "def shift_distance(s, t, nextCost, previousCost):\n    total = 0\n    for i in range(len(s)):\n        if s[i] == t[i]:\n            continue\n        a, b = ord(s[i]) - 97, ord(t[i]) - 97\n        forward = 0\n        c = a\n        while c != b:\n            forward += nextCost[c]\n            c = (c + 1) % 26\n        backward = 0\n        c = a\n        while c != b:\n            backward += previousCost[c]\n            c = (c + 25) % 26\n        total += min(forward, backward)\n    return total\n";

export const template = {
  category: "Sliding Window",
  pattern: "Shift cost from prefix counts",
  templateName: "shift-cost-prefix",
  title: "Shift Distance Between Two Strings",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Shift", text: "A shift moves characters forward within a range." },
    { name: "Distance", text: "The distance is the number of steps needed." },
    { name: "Total", text: "The answer sums the cost over positions." },
  ],
  patterns: [
    { name: "Prefix counts", text: "Count shifts with prefix sums." },
    { name: "Cost per position", text: "Compute each position's cost once." },
  ],
};
