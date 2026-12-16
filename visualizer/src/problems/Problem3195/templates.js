// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 11, title: "Container With Most Water", relation: "general_pattern", pattern: "compare extremes of the chosen set" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "track the first and last matches" },
];

const CODE = "def min_area(grid):\n    rows = [r for r, row in enumerate(grid) if any(row)]\n    cols = [c for c in range(len(grid[0])) if any(grid[r][c] for r in range(len(grid)))]\n    return (rows[-1] - rows[0] + 1) * (cols[-1] - cols[0] + 1)\n";

export const template = {
  category: "Greedy",
  pattern: "Bounding box of ones",
  templateName: "bounding-box-ones",
  title: "Find the Minimum Area to Cover All Ones I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Extremes", text: "The box uses the top, bottom, left and right ones." },
    { name: "Area", text: "Area is height times width." },
    { name: "Inclusive", text: "Both edges count as cells." },
  ],
  patterns: [
    { name: "Min and max", text: "Track the extremes of the set." },
    { name: "Two directions", text: "Rows and columns are scanned separately." },
    { name: "Bounding box", text: "A box covers all points." },
  ],
};
