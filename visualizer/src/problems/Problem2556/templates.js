// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-cut test: a path exists in a binary grid, and removing any one cell on a route can break it.

const SIMILAR = [
  { number: 1091, title: 'Shortest Path in Binary Matrix', relation: 'similar_to', pattern: 'breadth-first search over open cells' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'flood search over a grid of open cells' },
];

const CODE = `from collections import deque

def can_disconnect(grid):
    rows, cols = len(grid), len(grid[0])
    end = (rows - 1, cols - 1)
    def shortest_route(board):
        if board[0][0] == 0 or board[rows - 1][cols - 1] == 0:
            return None
        parent = {(0, 0): None}
        queue = deque([(0, 0)])
        while queue:
            cell = queue.popleft()
            if cell == end:
                route = []
                while cell is not None:
                    route.append(cell)
                    cell = parent[cell]
                return route
            r, c = cell
            for nr, nc in ((r + 1, c), (r, c + 1)):
                if nr < rows and nc < cols and board[nr][nc] == 1 and (nr, nc) not in parent:
                    parent[(nr, nc)] = cell
                    queue.append((nr, nc))
        return None
    # cut one cell on any route; if no route exists at all, the answer is already yes
    route = shortest_route(grid)
    if route is None:
        return True
    for r, c in route[1:-1]:
        grid[r][c] = 0
        if shortest_route(grid) is None:
            return True
        grid[r][c] = 1
    return False
`;

export const template = {
  category: 'Graphs',
  pattern: 'Route search, then test cuts on the route',
  templateName: 'route-then-cut',
  title: 'Can one removed cell disconnect a grid path',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Moves', text: 'Add the other directions to the move list if the rules allow them.' },
    { name: 'Start or end blocked', text: 'Return the answer at once when the start or end is closed.' },
    { name: 'Larger grids', text: 'Find the cut cells from the route alone, which keeps the number of searches small.' },
  ],
  patterns: [
    { name: 'Cut must lie on every route', text: 'Only a cell that every route uses can disconnect them.' },
    { name: 'Search then test', text: 'Find one route, then test each cell on it.' },
    { name: 'Restore after a test', text: 'Each trial cell is put back before the next, so tests do not interfere.' },
  ],
};
