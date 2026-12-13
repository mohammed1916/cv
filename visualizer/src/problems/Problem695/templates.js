// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grid flood-fill method: from each unvisited land cell, explore its connected land and report the size.

const SIMILAR = [
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'the same grid scan starts a flood fill from each unvisited land cell, but only counts the islands' },
  { number: 1254, title: 'Number of Closed Islands', relation: 'variation_of', pattern: 'flood fill from the border first, then count only the islands the fill never reached' },
  { number: 130, title: 'Surrounded Regions', relation: 'similar_to', pattern: 'flood fill from the border marks cells that must be kept, and the rest are changed' },
];

const CODE = `def max_area_of_island(grid):
    if not grid or not grid[0]:
        return 0
    rows, cols = len(grid), len(grid[0])
    visited = [[False] * cols for _ in range(rows)]
    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1 and not visited[r][c]:
                area = 0
                stack = [(r, c)]
                visited[r][c] = True
                while stack:
                    cr, cc = stack.pop()
                    area += 1
                    for nr, nc in ((cr + 1, cc), (cr - 1, cc), (cr, cc + 1), (cr, cc - 1)):
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and not visited[nr][nc]:
                            visited[nr][nc] = True
                            stack.append((nr, nc))
                best = max(best, area)
    return best
`;

export const template = {
  category: 'Graph',
  pattern: 'Grid flood fill per component',
  templateName: 'grid-flood-fill',
  title: 'Max area of island',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Neighbour set', text: 'Change the four moves to eight directions, or to a custom move list, and the flood fill itself stays the same.' },
    { name: 'Measure', text: 'Count something else while filling, such as perimeter, colour counts, or the minimum and maximum coordinates, and keep the best value across components.' },
    { name: 'Boundary rule', text: 'Start the fill from border cells first when only interior components matter, then count what the fill did not reach.' },
  ],
  patterns: [
    { name: 'Visit once', text: 'A cell is marked when it is pushed, so no cell enters the stack twice and each component is explored exactly once.' },
    { name: 'Component by component', text: 'The outer scan starts a new search only at unvisited land, so each island is handled in one complete pass.' },
    { name: 'Explicit stack', text: 'An explicit stack replaces recursion, so deep islands on a large grid do not exceed the call-depth limit.' },
  ],
};
