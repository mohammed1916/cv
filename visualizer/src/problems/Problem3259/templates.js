// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 198, title: "House Robber", relation: "similar_to", pattern: "dp with a skip penalty" },
  { number: 309, title: "Best Time to Buy and Sell Stock with Cooldown", relation: "similar_to", pattern: "dp where switching costs a step" },
];

const CODE = "def maximum_energy_boost(energy_drink_a, energy_drink_b):\n    n = len(energy_drink_a)\n    a = [0] * n\n    b = [0] * n\n    a[0] = energy_drink_a[0]\n    b[0] = energy_drink_b[0]\n    for i in range(1, n):\n        a2 = a[i - 2] if i >= 2 else 0\n        b2 = b[i - 2] if i >= 2 else 0\n        a[i] = energy_drink_a[i] + max(a[i - 1], b2)\n        b[i] = energy_drink_b[i] + max(b[i - 1], a2)\n    return max(a[n - 1], b[n - 1])\n";

export const template = {
  category: "Array",
  pattern: "Array + Dynamic Programming",
  templateName: "maximum-energy-boost-from-two-drinks",
  title: "Maximum Energy Boost From Two Drinks",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "More drinks", text: "Add another row to the state, with a switch from any other drink." },
    { name: "Switch cost", text: "Change the penalty to a different number of lost hours." },
    { name: "Start choice", text: "Start with either drink at the first hour." },
  ],
  patterns: [
    { name: "Two states", text: "a[i] and b[i] are the best total ending on each drink at hour i." },
    { name: "Switch penalty", text: "Switching drinks skips one hour, so use the value two hours back." },
  ],
};
