// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1277, title: "Count Square Submatrices with All Ones", relation: "general_pattern", pattern: "count sub-blocks by their corner" },
  { number: 200, title: "Number of Islands", relation: "general_pattern", pattern: "scan a grid and mark regions" },
];

const CODE = "def black_blocks(m, n, coords):\n    black = Counter()\n    for x, y in coords:\n        for dx in (-1, 0):\n            for dy in (-1, 0):\n                if 0 <= x + dx < m - 1 and 0 <= y + dy < n - 1:\n                    black[(x + dx, y + dy)] += 1\n    counts = [0] * 5\n    for c in black.values():\n        counts[c] += 1\n    counts[0] = (m - 1) * (n - 1) - sum(counts[1:])\n    return counts\n";

export const template = {
  category: "Math",
  pattern: "Count windows by their corner cell",
  templateName: "corner-window-count",
  title: "Number of Black Blocks",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Corner", text: "Each 2x2 block is named by its top-left corner." },
    { name: "Count of black", text: "A block has zero to four black cells." },
    { name: "Zero blocks", text: "Blocks with no black cell are the rest." },
  ],
  patterns: [
    { name: "Count by corner", text: "Each black cell adds to the blocks around it." },
    { name: "Total minus used", text: "The empty blocks are found by subtraction." },
    { name: "Histogram", text: "An array counts how many blocks have each count." },
  ],
};
