// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the reverse multi-source flood: start a breadth-first search from every border cell of each region, move only to neighbours that are at least as high, and intersect the two reached sets.

const SIMILAR = [
  { number: 407, title: 'Trapping Rain Water II', relation: 'variation_of', pattern: 'flood inward from the border of a height map, always expanding from the lowest frontier first' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'scan a grid and run a search from each unvisited cell that starts a region' },
  { number: 130, title: 'Surrounded Regions', relation: 'similar_to', pattern: 'search from border cells first, then treat anything the search never reached as the interior' },
];

const CODE = `from collections import deque


class Solution:
    def pacificAtlantic(self, heights):
        if not heights or not heights[0]:
            return []
        rows, cols = len(heights), len(heights[0])

        def flood(starts):
            reached = set(starts)
            queue = deque(starts)
            while queue:
                r, c = queue.popleft()
                for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nr, nc = r + dr, c + dc
                    if (0 <= nr < rows and 0 <= nc < cols
                            and (nr, nc) not in reached
                            and heights[nr][nc] >= heights[r][c]):
                        reached.add((nr, nc))
                        queue.append((nr, nc))
            return reached

        top_left = [(r, 0) for r in range(rows)] + [(0, c) for c in range(1, cols)]
        bottom_right = [(r, cols - 1) for r in range(rows)] + [(rows - 1, c) for c in range(cols - 1)]
        pacific = flood(top_left)
        atlantic = flood(bottom_right)
        return [[r, c] for r, c in sorted(pacific & atlantic)]


if __name__ == "__main__":
    import sys, json
    print(json.dumps(Solution().pacificAtlantic(json.loads(sys.stdin.read()))))
`;

export const template = {
  category: 'Graph',
  pattern: 'Reverse multi-source flood from the borders',
  templateName: 'reverse-border-flood',
  title: 'Pacific Atlantic Water Flow',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Ocean edges', text: 'Change which borders seed each search, such as only two sides or a single side, and the same flood still gives each ocean its reachable set.' },
    { name: 'Movement rule', text: 'Change the comparison (strictly higher, lower, or equal only) or the neighbour set, such as diagonals, and only the step test inside the flood changes.' },
    { name: 'Answer rule', text: 'Return the intersection for cells that reach both, the union for cells that reach either, or the count of cells, using the same two reached sets.' },
  ],
  patterns: [
    { name: 'Flood from the outside in', text: 'Searching from the borders inward reaches every cell that can drain to that border, which is easier than searching from every cell outward.' },
    { name: 'Reverse the direction of flow', text: 'Water moves downhill, so moving uphill from the ocean finds the same cells without checking each cell separately.' },
    { name: 'Intersect the reached sets', text: 'Each ocean produces its own set of reached cells, and the answer is the cells that appear in both sets.' },
  ],
};
