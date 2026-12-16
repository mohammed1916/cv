// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a grid path count: a DP over cells, where each mirror sends the walker to a new cell.

const SIMILAR = [
  { number: 62, title: 'Unique Paths', relation: 'variation_of', pattern: 'count paths over a grid with a DP table' },
  { number: 63, title: 'Unique Paths II', relation: 'similar_to', pattern: 'blocked cells remove paths from the table' },
];

const CODE = `def count_mirror_paths(grid, start, end):
    rows, cols = len(grid), len(grid[0])
    ways = {start: 1}
    order = sorted(((r, c) for r in range(rows) for c in range(cols)))
    for r, c in order:
        w = ways.get((r, c), 0)
        if w == 0:
            continue
        for nr, nc in reflect(grid, r, c):   # the mirror sends the walker to a new cell
            if 0 <= nr < rows and 0 <= nc < cols:
                ways[(nr, nc)] = ways.get((nr, nc), 0) + w
    return ways.get(end, 0)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Path counting over a reflected grid',
  templateName: 'grid-path-count-reflect',
  title: 'Twisted mirror path count',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Mirror rule', text: 'Change reflect() when a mirror sends the walker in a different direction.' },
    { name: 'Visit order', text: 'Process cells in an order that finishes each cell before it is used.' },
  ],
  patterns: [
    { name: 'Count by cell', text: 'Each cell stores how many ways reach it, and these add up along the moves.' },
    { name: 'Move per mirror', text: 'Every mirror is one move, so the search follows reflections, not steps.' },
  ],
};
