// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1547, title: "Minimum Cost to Cut a Stick", relation: "similar_to", pattern: "choose cuts in a cost order" },
  { number: 1000, title: "Minimum Cost to Merge Stones", relation: "general_pattern", pattern: "merge the cheapest pieces first" },
];

const CODE = "def min_cost(m, n, horizontal, vertical):\n    cuts = [(c, 'h') for c in horizontal] + [(c, 'v') for c in vertical]\n    cuts.sort(reverse=True)\n    h_pieces, v_pieces = 1, 1\n    total = 0\n    for cost, kind in cuts:\n        if kind == 'h':\n            total += cost * v_pieces\n            h_pieces += 1\n        else:\n            total += cost * h_pieces\n            v_pieces += 1\n    return total\n";

export const template = {
  category: "Greedy",
  pattern: "Cut the cheapest line first",
  templateName: "cheapest-cut-greedy",
  title: "Minimum Cost for Cutting Cake I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Cut cost", text: "A cut costs its value times the pieces it crosses." },
    { name: "Order", text: "Expensive cuts are made first." },
    { name: "Pieces", text: "Each cut adds a piece on one side." },
  ],
  patterns: [
    { name: "Greedy by cost", text: "Sort the costs and take the largest first." },
    { name: "Count pieces", text: "Track pieces in each direction." },
    { name: "Two lists merged", text: "Horizontal and vertical cuts share one order." },
  ],
};
