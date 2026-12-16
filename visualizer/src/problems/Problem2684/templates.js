// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a DP over cells, where each cell's best value comes from up to three moves that increase the value.

const SIMILAR = [
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'each cell is filled from cells before it' },
  { number: 1220, title: 'Count Vowels Permutation', relation: 'similar_to', pattern: 'transitions between states from earlier cells' },
];

const CODE = `def max_moves(grid):
    rows, cols = len(grid), len(grid[0])
    best = [[0] * cols for _ in range(rows)]
    answer = 0
    for c in range(cols - 2, -1, -1):          # sweep columns right to left
        for r in range(rows):
            moves = 0
            for dr in (-1, 0, 1):
                nr = r + dr
                if 0 <= nr < rows and grid[nr][c + 1] > grid[r][c]:
                    moves = max(moves, 1 + best[nr][c + 1])
            best[r][c] = moves
            answer = max(answer, moves)
    return answer
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Grid DP over moves',
  templateName: 'grid-dp-increasing-moves',
  title: 'Maximum number of moves in a grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Allowed moves', text: 'Change the set of neighbour moves in the inner loop.' },
    { name: 'Condition', text: 'Change the comparison that allows a move.' },
  ],
  patterns: [
    { name: 'Fill from the end', text: 'Compute each cell from the cells that come after it.' },
    { name: 'Best of neighbours', text: 'A cell takes the best value among the moves that qualify.' },
  ],
};
