// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 307, title: "Range Sum Query - Mutable", relation: "similar_to", pattern: "a tree over positions for range queries" },
  { number: 715, title: "Range Module", relation: "general_pattern", pattern: "keep ranges of occupied positions" },
];

const CODE = "class Blocks:\n    def __init__(self, n):\n        self.tree = SegmentTree(n + 1)   # max free gap ending at each position\n    def place(self, x):\n        self.tree.mark_blocked(x)\n    def fits(self, x, size):\n        return self.tree.max_gap(0, x) >= size\n";

export const template = {
  category: "Segment Tree",
  pattern: "Range maximum for block queries",
  templateName: "block-placement-tree",
  title: "Block Placement Queries",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Obstacle", text: "A placed block removes positions from free space." },
    { name: "Gap", text: "A query asks whether a gap of a size fits." },
    { name: "Order", text: "Queries arrive in time order." },
  ],
  patterns: [
    { name: "Range maximum", text: "A tree gives the largest gap in a range." },
    { name: "Point update", text: "One position changes at a time." },
    { name: "Log time", text: "Each update and query walks the tree." },
  ],
};
