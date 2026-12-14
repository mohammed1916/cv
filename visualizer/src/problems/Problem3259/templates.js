// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def maximum_energy_boost(energy_drink_a, energy_drink_b):\n    n = len(energy_drink_a)\n    a = [0] * n\n    b = [0] * n\n    a[0] = energy_drink_a[0]\n    b[0] = energy_drink_b[0]\n    for i in range(1, n):\n        a2 = a[i - 2] if i >= 2 else 0\n        b2 = b[i - 2] if i >= 2 else 0\n        a[i] = energy_drink_a[i] + max(a[i - 1], b2)\n        b[i] = energy_drink_b[i] + max(b[i - 1], a2)\n    return max(a[n - 1], b[n - 1])\n";

export const template = {
  category: "Array",
  pattern: "Array + Dynamic Programming",
  templateName: "maximum-energy-boost-from-two-drinks",
  title: "Maximum Energy Boost From Two Drinks",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Track the best energy ending on each drink; a switch costs the hour in between, so each step looks back two hours." }],
};
