// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the region sweep: group cells into regions, then average each region and write it back.

const SIMILAR = [
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'flood fill to group neighbouring cells' },
];

const CODE = `def region_average(image, threshold):
    rows, cols = len(image), len(image[0])
    seen = [[False] * cols for _ in range(rows)]
    out = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if seen[r][c]:
                continue
            cells, stack = [], [(r, c)]
            seen[r][c] = True
            while stack:
                y, x = stack.pop()
                cells.append((y, x))
                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    ny, nx = y + dy, x + dx
                    if 0 <= ny < rows and 0 <= nx < cols and not seen[ny][nx]:
                        if abs(image[ny][nx] - image[y][x]) <= threshold:
                            seen[ny][nx] = True
                            stack.append((ny, nx))
            avg = sum(image[y][x] for y, x in cells) // len(cells)
            for y, x in cells:
                out[y][x] = avg
    return out
`;

export const template = {
  category: 'Grids',
  pattern: 'Flood fill regions, then aggregate',
  templateName: 'flood-region-average',
  title: 'Find the grid of region average',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Region rule', text: 'Change the neighbour test that decides when two cells join a region.' },
    { name: 'Rounding', text: 'Change the integer division when the output is not floored.' },
  ],
  patterns: [
    { name: 'Region by flood fill', text: 'Grow each region with a stack so every cell is visited once.' },
    { name: 'Write back', text: 'After the region total is known, write one value to all of its cells.' },
  ],
};
