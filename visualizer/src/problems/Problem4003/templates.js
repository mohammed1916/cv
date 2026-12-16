// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grid DP with a fixed entry cost: each cell's cost is the product of its row and column indices.

const SIMILAR = [
  { number: 64, title: 'Minimum Path Sum', relation: 'variation_of', pattern: 'best cost to each cell from the top and left' },
  { number: 1289, title: 'Minimum Falling Path Sum II', relation: 'similar_to', pattern: 'best path cost with a restriction on steps' },
];

const CODE = `def min_cost_path(m, n, penalty):
    entry = lambda i, j: (i + 1) * (j + 1)
    NEG = float("inf")
    best = [[NEG] * n for _ in range(m)]
    best[0][0] = entry(0, 0)
    for i in range(m):
        for j in range(n):
            if i == 0 and j == 0:
                continue
            options = []
            if i > 0:
                options.append(best[i - 1][j] + entry(i, j) + penalty)
            if j > 0:
                options.append(best[i][j - 1] + entry(i, j))
            best[i][j] = min(options)
    return best[m - 1][n - 1]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Grid path with a move penalty',
  templateName: 'grid-penalty-dp',
  title: 'Minimum cost path with alternating directions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cell cost', text: 'Change the entry cost formula for each cell.' },
    { name: 'Penalty', text: 'Add the penalty only when the move changes direction.' },
    { name: 'Moves', text: 'Use the allowed moves from the task.' },
  ],
  patterns: [
    { name: 'Cell table', text: 'Each cell takes the best cost from its predecessors.' },
    { name: 'Penalty on switch', text: 'A penalty applies when the direction changes.' },
    { name: 'Corner start', text: 'Start from the top-left corner with its own cost.' },
  ],
};
