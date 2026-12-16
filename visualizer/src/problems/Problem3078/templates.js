// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 290, title: 'Word Pattern', relation: 'similar_to', pattern: 'map pattern symbols to values consistently' },
    { number: 205, title: 'Isomorphic Strings', relation: 'similar_to', pattern: 'each symbol keeps one partner' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Allow reuse', text: 'If two letters may share a digit, drop the check that the mapped values differ.' },
    { name: 'Rectangular patterns', text: 'Compare each cell of the pattern with the matching cell of the board window.' },
  ],
  patterns: [
    { name: 'Slide the window', text: 'Try every top-left start cell.' },
    { name: 'Consistent map', text: 'A letter always maps to the same digit, and different letters need different digits.' },
  ],
};
