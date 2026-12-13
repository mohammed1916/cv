// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the flood-fill method: when an unvisited land cell is found, a BFS marks the whole connected region so it is counted once.

const SIMILAR = [
  { number: 695, title: 'Max Area of Island', relation: 'variation_of', pattern: 'the same flood fill, but each region reports its size instead of a count' },
  { number: 130, title: 'Surrounded Regions', relation: 'similar_to', pattern: 'flood fill from the border marks the cells that must not change' },
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'count connected components of a graph given as an adjacency matrix' },
];

const CODE = `from collections import deque

def num_islands(grid):
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    visited = set()
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1' and (r, c) not in visited:
                count += 1
                visited.add((r, c))
                queue = deque([(r, c)])
                while queue:
                    x, y = queue.popleft()
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nx, ny = x + dx, y + dy
                        if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == '1' and (nx, ny) not in visited:
                            visited.add((nx, ny))
                            queue.append((nx, ny))
    return count
`;

export const template = {
  category: 'Graph',
  pattern: 'Flood fill each unvisited component',
  templateName: 'component-flood-fill',
  title: 'Number of islands',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Region size', text: 'Count the cells taken from the queue during each flood instead of only counting floods, to report the largest or total area.' },
    { name: 'Neighbour rule', text: 'Change which neighbours are allowed (eight directions, or a value other than land) by editing the offset list and the membership test; the outer loop stays the same.' },
    { name: 'Traversal order', text: 'Replace the queue with a stack or recursion for a depth-first flood; the number of components found is the same.' },
  ],
  patterns: [
    { name: 'Mark on discovery', text: 'A cell is marked visited when it is queued, so no region cell is added twice and each cell is processed once.' },
    { name: 'One start per component', text: 'The outer scan starts a flood only at unvisited land, so each connected region is counted exactly once.' },
    { name: 'Bounded neighbour check', text: 'Each neighbour is tested for bounds, value, and visit state before it joins the queue, which keeps the flood inside the grid.' },
  ],
};
