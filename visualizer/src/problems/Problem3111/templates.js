// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: interval cover with sorted points. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 435, title: "Non-overlapping Intervals", relation: "similar_to", pattern: "greedy choice of interval ends" },
  { number: 452, title: "Minimum Number of Arrows to Burst Balloons", relation: "similar_to", pattern: "cover intervals with few points" },
];

const CODE = "def min_rectangles(points, w):\n    xs = sorted({x for x, _ in points})\n    count = 0\n    start = None\n    for x in xs:\n        if start is not None and x <= start + w:\n            continue\n        start = x\n        count += 1\n    return count\n";

export const template = {
  category: "Greedy",
  pattern: "Interval cover with sorted points",
  templateName: "interval-cover-sorted",
  title: "Minimum Rectangles to Cover Points",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rectangles", text: "Each rectangle has width at most a limit." },
    { name: "Cover", text: "Every point must lie on a rectangle." },
    { name: "Count", text: "The answer is the fewest rectangles." },
  ],
  patterns: [
    { name: "Sort points", text: "Sorted points are covered greedily." },
    { name: "Extend the cover", text: "Each rectangle starts at the leftmost uncovered point." },
  ],
};
