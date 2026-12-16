// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Check that consecutive move numbers are one knight move apart, starting at the top-left corner.

const SIMILAR = [
  { number: 79, title: "Word Search", relation: "similar_to", pattern: "a grid walk that checks each next cell" },
  { number: 51, title: "N-Queens", relation: "general_pattern", pattern: "place pieces with a rule" },
  { number: 999, title: "Available Captures for Rook", relation: "general_pattern", pattern: "scan a grid for a rule" },
];

const CODE = `def valid_knight_tour(grid):
    n = len(grid)
    pos = {}
    for r in range(n):
        for c in range(n):
            pos[grid[r][c]] = (r, c)
    if pos.get(0) != (0, 0):
        return False
    for k in range(1, n * n):
        r1, c1 = pos[k - 1]
        r2, c2 = pos[k]
        if (abs(r1 - r2), abs(c1 - c2)) not in ((1, 2), (2, 1)):
            return False
    return True
`;

export const template = {
  category: "Simulation",
  pattern: "Walk checked move by move",
  templateName: "move-sequence-check",
  title: "Check a knight tour configuration",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Board size", text: "Change n when the board is not square." },
    { name: "Start cell", text: "Change the start when the tour begins elsewhere." },
    { name: "Move set", text: "Change the move test for another piece." },
  ],
  patterns: [
    { name: "Index by number", text: "Store each cell under its move number." },
    { name: "Check each step", text: "Every consecutive pair is verified once." },
    { name: "Early exit", text: "Stop at the first broken step." },
  ],
};
