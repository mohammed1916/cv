// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 3218, title: "Minimum Cost for Cutting Cake I", relation: "similar_to", pattern: "same cuts with a small cake" },
  { number: 1547, title: "Minimum Cost to Cut a Stick", relation: "similar_to", pattern: "cut cost depends on the piece size" },
];

const CODE = "def minimum_cost_to_cut(m, n, horizontalCut, verticalCut):\n    h = sorted(horizontalCut, reverse=True)\n    v = sorted(verticalCut, reverse=True)\n    i = 0\n    j = 0\n    hp = 1\n    vp = 1\n    total = 0\n    while i < len(h) or j < len(v):\n        if j == len(v) or (i < len(h) and h[i] >= v[j]):\n            total += h[i] * vp\n            hp += 1\n            i += 1\n        else:\n            total += v[j] * hp\n            vp += 1\n            j += 1\n    return total\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Sorting",
  templateName: "minimum-cost-for-cutting-cake-ii",
  title: "Minimum Cost for Cutting Cake II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Piece factor", text: "Cost is the cut price; later cuts apply to more pieces, so expensive cuts go first." },
    { name: "Tie order", text: "Equal prices of both kinds can be taken in either order." },
    { name: "Large cake", text: "Sort both lists in descending order and merge them instead of using DP." },
  ],
  patterns: [
    { name: "Biggest first", text: "Take the largest cut cost still available from either direction." },
    { name: "Pieces counter", text: "A horizontal cut costs the price times the number of vertical pieces, and the other way round." },
  ],
};
