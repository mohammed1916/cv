// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a grid DP where each cell keeps the best score for every cost spent so far.

const SIMILAR = [
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'right and down moves over a grid' },
  { number: 64, title: 'Minimum Path Sum', relation: 'variation_of', pattern: 'best value on a right and down path' },
];

const CODE = `def max_path_score(grid, k):
    rows, cols = len(grid), len(grid[0])
    NEG = float("-inf")
    # best[r][c][spent]: best score reaching (r, c) having spent this much cost
    best = [[[NEG] * (k + 1) for _ in range(cols)] for _ in range(rows)]
    value, cost = grid[0][0]
    if cost <= k:
        best[0][0][cost] = value
    for r in range(rows):
        for c in range(cols):
            for spent in range(k + 1):
                if best[r][c][spent] == NEG:
                    continue
                for nr, nc in ((r + 1, c), (r, c + 1)):   # only right or down
                    if nr < rows and nc < cols:
                        v, w = grid[nr][nc]
                        if spent + w <= k:
                            best[nr][nc][spent + w] = max(best[nr][nc][spent + w], best[r][c][spent] + v)
    answer = max(best[rows - 1][cols - 1])
    return answer if answer != NEG else -1
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Grid DP with a cost budget',
  templateName: 'grid-budget-dp',
  title: 'Maximum path score in a grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Moves', text: 'Add or remove move directions when the path can go another way.' },
    { name: 'Budget', text: 'Change the cost each cell adds and the check against k.' },
  ],
  patterns: [
    { name: 'State per budget', text: 'Each cell keeps one best score for every cost it could have spent.' },
    { name: 'Forward moves', text: 'Cells are filled in order so each one is final before it is extended.' },
  ],
};
