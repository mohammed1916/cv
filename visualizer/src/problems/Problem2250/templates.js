// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 35, title: "Search Insert Position", relation: "similar_to", pattern: "a lower bound on a sorted list" },
  { number: 1351, title: "Count Negative Numbers in a Sorted Matrix", relation: "general_pattern", pattern: "binary search a sorted row to count" },
];

const CODE = "def count_covering(rectangles, points):\n    by_height = sorted(rectangles, key=lambda r: r[1])\n    heights = [r[1] for r in by_height]\n    out = []\n    for x, y in points:\n        i = lower_bound(heights, y)           # rectangles tall enough\n        out.append(count_wide_enough(by_height[i:], x))\n    return out\n";

export const template = {
  category: "Binary Search",
  pattern: "Count rectangles that cover a point",
  templateName: "sorted-lower-bound-count",
  title: "Count Number of Rectangles Containing Each Point",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Heights", text: "Only rectangles at least as tall as the point can cover it." },
    { name: "Width check", text: "The x value must be at most the rectangle length." },
    { name: "Many points", text: "Points are answered one at a time against sorted data." },
  ],
  patterns: [
    { name: "Sort the bounds", text: "Sorting turns the query into a range search." },
    { name: "Lower bound", text: "One binary search finds the first valid row." },
    { name: "Offline answer", text: "Queries are answered over one fixed set of data." },
  ],
};
