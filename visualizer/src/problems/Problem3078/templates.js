// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grid pattern scan: try each start cell and each direction, and check the pattern letters in order.

const SIMILAR = [
  { number: 79, title: 'Word Search', relation: 'similar_to', pattern: 'try every start cell and walk the grid to match letters' },
];

const CODE = `def match_pattern(grid, pattern):
    rows, cols = len(grid), len(grid[0])
    for r in range(rows):
        for c in range(cols):
            for dr, dc in ((0, 1), (1, 0), (1, 1)):   # one fixed direction per check
                ok = True
                for k, ch in enumerate(pattern):
                    rr, cc = r + dr * k, c + dc * k
                    if not (0 <= rr < rows and 0 <= cc < cols) or grid[rr][cc] != ch:
                        ok = False
                        break
                if ok:
                    return [r, c]
    return [-1, -1]
`;

export const template = {
  category: 'Grids',
  pattern: 'Start cell and direction scan',
  templateName: 'grid-start-direction-scan',
  title: 'Match alphanumerical pattern in matrix',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Directions', text: 'Add or remove directions to match the statement.' },
    { name: 'Pattern letters', text: 'Change the letter test when a pattern position matches a class of characters.' },
  ],
  patterns: [
    { name: 'Start and direction', text: 'A match is fixed by its first cell and one direction.' },
    { name: 'Early exit', text: 'Stop checking a direction at the first mismatch.' },
  ],
};
