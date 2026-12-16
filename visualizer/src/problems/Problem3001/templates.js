// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: minimum moves to a line. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1222, title: "Queens That Can Attack the King", relation: "similar_to", pattern: "lines of attack from a point" },
  { number: 51, title: "N-Queens", relation: "similar_to", pattern: "queen line rules" },
];

const CODE = "def min_moves_to_capture_the_queen(a, b, c, d, e, f):\n    def blocked(start, end, blocker):\n        dr = (end[0] > start[0]) - (end[0] < start[0])\n        dc = (end[1] > start[1]) - (end[1] < start[1])\n        steps = max(abs(end[0] - start[0]), abs(end[1] - start[1]))\n        return any(start[0] + s * dr == blocker[0] and start[1] + s * dc == blocker[1] for s in range(1, steps))\n\n    rook, bishop, queen = (a, b), (c, d), (e, f)\n    if (a == e or b == f) and not blocked(rook, queen, bishop):\n        return 1\n    if abs(c - e) == abs(d - f) and not blocked(bishop, queen, rook):\n        return 1\n    return 2\n";

export const template = {
  category: "Simulation",
  pattern: "Minimum moves to a line",
  templateName: "minimum-moves-line",
  title: "Minimum Moves to Capture The Queen",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Capture", text: "A queen can capture along rows, columns and diagonals." },
    { name: "Blockers", text: "Other pieces block a line." },
    { name: "Minimum", text: "The answer is the fewest moves to capture." },
  ],
  patterns: [
    { name: "Check lines", text: "Test each line from the queen to the target." },
    { name: "Count blockers", text: "Blocked lines add no moves." },
  ],
};
