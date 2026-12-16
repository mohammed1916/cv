// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 207, title: "Course Schedule", relation: "general_pattern", pattern: "a graph walk that finds cycles" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a set of seen nodes" },
];

const CODE = "def count_houses(n, edges):\n    # a circle of houses plus extra links; count the houses in each part\n    adj = build(edges)\n    seen = set()\n    sizes = []\n    for h in range(n):\n        if h not in seen:\n            sizes.append(walk_component(adj, h, seen))\n    return max(sizes)\n";

export const template = {
  category: "Graph",
  pattern: "Cycle and tree sizes in a circle",
  templateName: "cycle-tree-count",
  title: "Count Houses in a Circular Street II",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Circle", text: "The street forms a loop with tree branches." },
    { name: "Parts", text: "Each part is a connected group of houses." },
    { name: "Count", text: "The answer is a count of houses in one part." },
  ],
  patterns: [
    { name: "Connected parts", text: "A walk finds one part at a time." },
    { name: "Visited set", text: "Each house is counted once." },
    { name: "Loop check", text: "A cycle changes how parts are counted." },
  ],
};
