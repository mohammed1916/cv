// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a breadth-first search over (cell, energy, litter collected), with resets refilling energy.

const SIMILAR = [
  { number: 1293, title: 'Shortest Path in a Grid with Obstacles Elimination', relation: 'similar_to', pattern: 'breadth-first search over (cell, resource) states' },
  { number: 994, title: 'Rotting Oranges', relation: 'similar_to', pattern: 'breadth-first search layer by layer over a grid' },
];

const CODE = `from collections import deque

def min_moves_to_clean(grid, energy):
    rows, cols = len(grid), len(grid[0])
    litter = {}
    start = None
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "L":
                litter[(r, c)] = len(litter)
            if grid[r][c] == "S":
                start = (r, c)
    if not litter:
        return 0
    full = (1 << len(litter)) - 1
    seen = {(start, energy, 0)}
    queue = deque([(start, energy, 0, 0)])
    while queue:
        (r, c), e, mask, d = queue.popleft()
        if mask == full:
            return d
        if (r, c) in litter:
            mask |= 1 << litter[(r, c)]
        if grid[r][c] == "R":
            e = energy
        if e == 0:
            continue
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != "W":
                state = ((nr, nc), e - 1, mask)
                if (state[0], state[1], state[2]) not in seen:
                    seen.add((state[0], state[1], state[2]))
                    queue.append((state[0], e - 1, mask, d + 1))
    return -1
`;

export const template = {
  category: 'Graph',
  pattern: 'Search with energy and a litter mask',
  templateName: 'search-energy-mask',
  title: 'Fewest moves to clean a grid under an energy limit',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Energy', text: 'Change the starting energy and the reset rule.' },
    { name: 'Targets', text: 'Change the litter marker when the targets are different.' },
    { name: 'Walls', text: 'Change the wall marker when the grid uses another symbol.' },
  ],
  patterns: [
    { name: 'Resource in state', text: 'Energy and the collected set are part of the visited key.' },
    { name: 'Layered search', text: 'A breadth-first search finds the fewest moves first.' },
  ],
};
