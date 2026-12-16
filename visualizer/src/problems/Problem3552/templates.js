// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a breadth-first search over (cell, used portal letters), where a portal jump costs no move.

const SIMILAR = [
  { number: 1293, title: 'Shortest Path in a Grid with Obstacles Elimination', relation: 'similar_to', pattern: 'breadth-first search over (cell, extra state)' },
  { number: 127, title: 'Word Ladder', relation: 'similar_to', pattern: 'breadth-first search with a shortest step count' },
];

const CODE = `from collections import deque

def min_moves_with_portals(grid, portals):
    rows, cols = len(grid), len(grid[0])
    start, goal = (0, 0), (rows - 1, cols - 1)
    dist = {(start, frozenset()): 0}
    queue = deque([(start, frozenset())])
    while queue:
        (r, c), used = queue.popleft()
        d = dist[((r, c), used)]
        if (r, c) == goal:
            return d
        if grid[r][c] in portals and grid[r][c] not in used:
            for pr, pc in portals[grid[r][c]]:
                state = ((pr, pc), used | {grid[r][c]})
                if state not in dist:
                    dist[state] = d
                    queue.appendleft(state)
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != "#":
                state = ((nr, nc), used)
                if state not in dist:
                    dist[state] = d + 1
                    queue.append(state)
    return -1
`;

export const template = {
  category: 'Graph',
  pattern: 'Breadth-first search with portal state',
  templateName: 'bfs-portal-state',
  title: 'Shortest grid route with one-use portals',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Portal rule', text: 'Change the used-set rule when a portal can be used more than once.' },
    { name: 'Blocked cells', text: 'Change the wall symbol when the grid uses another marker.' },
    { name: 'Diagonals', text: 'Add diagonal moves when the grid allows them.' },
  ],
  patterns: [
    { name: 'Extra state', text: 'The used portal letters are part of the visited key.' },
    { name: 'Zero-cost edges', text: 'A portal jump is added to the front of the queue with the same distance.' },
  ],
};
