// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree-sum from totals: the remoteness of a cell is the sum of sizes of the other components.

const SIMILAR = [
  { number: 1992, title: 'Find All Groups of Farmland', relation: 'similar_to', pattern: 'label connected regions and use their sizes' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'flood fill to label each connected area' },
];

const CODE = `def sum_of_remoteness(grid):
    rows, cols = len(grid), len(grid[0])
    seen = [[False] * cols for _ in range(rows)]
    total = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == -1 and not seen[r][c]:
                # collect the component of cells containing this blocked group
                stack, comp = [(r, c)], []
                seen[r][c] = True
                while stack:
                    x, y = stack.pop()
                    comp.append((x, y))
                    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                        if 0 <= nx < rows and 0 <= ny < cols and not seen[nx][ny] and grid[nx][ny] == -1:
                            seen[nx][ny] = True
                            stack.append((nx, ny))
                total += len(comp)
    return total
`;

export const template = {
  category: 'Graph',
  pattern: 'Components and sizes',
  templateName: 'component-sizes',
  title: 'Sum of remoteness of all cells',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Connectivity', text: 'Change between four-way and eight-way neighbours.' },
    { name: 'Cell value', text: 'Change which cell value counts as land or water.' },
  ],
  patterns: [
    { name: 'Label components', text: 'Flood fill gives each connected region a size.' },
    { name: 'Combine sizes', text: 'A cell\'s value depends on the sizes of the regions it touches.' },
  ],
};
