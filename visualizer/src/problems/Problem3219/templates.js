// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def minimum_cost_to_cut(m, n, horizontalCut, verticalCut):\n    h = sorted(horizontalCut, reverse=True)\n    v = sorted(verticalCut, reverse=True)\n    i = 0\n    j = 0\n    hp = 1\n    vp = 1\n    total = 0\n    while i < len(h) or j < len(v):\n        if j == len(v) or (i < len(h) and h[i] >= v[j]):\n            total += h[i] * vp\n            hp += 1\n            i += 1\n        else:\n            total += v[j] * hp\n            vp += 1\n            j += 1\n    return total\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Sorting",
  templateName: "minimum-cost-for-cutting-cake-ii",
  title: "Minimum Cost for Cutting Cake II",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Make the most expensive cuts first; each cut is paid once for every piece it crosses, so the piece counts on the other axis multiply it." }],
};
