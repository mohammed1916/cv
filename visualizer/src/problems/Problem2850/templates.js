// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pair each surplus stone with an empty cell by backtracking, pruning any branch whose total distance already reaches the best.

const SIMILAR = [
  { number: 51, title: "N-Queens", relation: "general_pattern", pattern: "place pieces with a rule" },
  { number: 46, title: "Permutations", relation: "general_pattern", pattern: "try each pairing once" },
  { number: 980, title: "Unique Paths III", relation: "general_pattern", pattern: "a grid search with pruning" },
];

const CODE = `def min_moves(grid):
    stones = []
    empty = []
    for r in range(3):
        for c in range(3):
            if grid[r][c] > 1:
                stones += [(r, c)] * (grid[r][c] - 1)
            elif grid[r][c] == 0:
                empty.append((r, c))
    best = [float("inf")]
    used = [False] * len(empty)
    def go(i, total):
        if total >= best[0]:
            return
        if i == len(stones):
            best[0] = total
            return
        sr, sc = stones[i]
        for j, (er, ec) in enumerate(empty):
            if not used[j]:
                used[j] = True
                go(i + 1, total + abs(sr - er) + abs(sc - ec))
                used[j] = False
    go(0, 0)
    return best[0]
`;

export const template = {
  category: "Backtracking",
  pattern: "Pair surplus with empty cells and prune",
  templateName: "backtrack-prune-distance",
  title: "Minimum moves to spread stones over a grid",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Grid size", text: "Change the loops when the grid is not 3 by 3." },
    { name: "Distance", text: "Use another distance when moves are not Manhattan." },
    { name: "Pruning", text: "Add a lower bound to prune more." },
  ],
  patterns: [
    { name: "Assign stones", text: "Each stone is matched to one empty cell." },
    { name: "Prune by bound", text: "A branch that is already worse is dropped." },
    { name: "Small search", text: "A small grid keeps the search quick." },
  ],
};
