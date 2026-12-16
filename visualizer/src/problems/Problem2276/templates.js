// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 715, title: "Range Module", relation: "similar_to", pattern: "add and remove ranges with a tree" },
  { number: 352, title: "Data Stream as Disjoint Intervals", relation: "similar_to", pattern: "merge touching intervals as values arrive" },
];

const CODE = "class Counter:\n    def add(self, lo, hi):\n        self.cover(1, 1, N, lo, hi)          # set covered leaves\n    def count(self):\n        return self.total[1]                  # covered integers\n";

export const template = {
  category: "Ordered Set",
  pattern: "Disjoint intervals with a segment tree",
  templateName: "segment-tree-cover-count",
  title: "Count Integers in Intervals",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Range cover", text: "Adding an interval marks every integer it touches." },
    { name: "Count", text: "The answer is the number of covered integers." },
    { name: "Overlap", text: "Overlapping ranges do not count twice." },
  ],
  patterns: [
    { name: "Segment tree", text: "A tree stores the count for each range of values." },
    { name: "Lazy cover", text: "Full ranges are set at once." },
    { name: "Coordinates", text: "Only the needed numbers are kept as leaves." },
  ],
};
