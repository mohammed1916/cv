// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template runs a DP over the grid, keeping the set of achievable XOR values for each cell.

const SIMILAR = [
  { number: 980, title: 'Unique Paths III', relation: 'similar_to', pattern: 'grid paths with state carried from cell to cell' },
];

const CODE = `def min_xor_path(grid):
    rows, cols = len(grid), len(grid[0])
    reach = [[set() for _ in range(cols)] for _ in range(rows)]
    reach[0][0] = {grid[0][0]}
    for r in range(rows):
        for c in range(cols):
            if r == 0 and c == 0:
                continue
            prev = set()
            if r > 0:
                prev |= reach[r - 1][c]
            if c > 0:
                prev |= reach[r][c - 1]
            reach[r][c] = {v ^ grid[r][c] for v in prev}
    return min(reach[rows - 1][cols - 1])
`;

export const template = {
  category: 'Grid DP',
  pattern: 'Reachable values per cell',
  templateName: 'grid-reachable-values',
  title: 'Minimum XOR path in a grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Moves', text: 'Change the allowed moves to the directions in the statement.' },
    { name: 'Combine', text: 'Replace XOR with the combining rule the statement defines.' },
  ],
  patterns: [
    { name: 'Value sets', text: 'Each cell stores the set of values reachable from the start.' },
    { name: 'Final minimum', text: 'The answer is the smallest value in the final cell set.' },
  ],
};
