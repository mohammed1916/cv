// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: area split by a horizontal line. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 391, title: "Perfect Rectangle", relation: "similar_to", pattern: "area sums of rectangles" },
  { number: 850, title: "Rectangle Area II", relation: "similar_to", pattern: "sweep over areas" },
];

const CODE = "def separate_squares(squares):\n    total = sum(l * l for _, _, l in squares)\n    half = total / 2\n\n    def area_below(line):\n        return sum(l * min(l, max(0, line - y)) for _, y, l in squares)\n\n    low = min(y for _, y, _ in squares)\n    high = max(y + l for _, y, l in squares)\n    for step in range(60):\n        mid = (low + high) / 2\n        if area_below(mid) < half:\n            low = mid\n        else:\n            high = mid\n    return high\n";

export const template = {
  category: "Geometry",
  pattern: "Area split by a horizontal line",
  templateName: "area-split-line",
  title: "Separate Squares I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Squares", text: "Each square has a corner and a side." },
    { name: "Line", text: "A horizontal line splits the area in half." },
    { name: "Minimum", text: "The answer is the lowest such line." },
  ],
  patterns: [
    { name: "Total area", text: "Sum all squares first." },
    { name: "Binary search the line", text: "Search the height where half the area is below." },
  ],
};
