// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a Dijkstra on a grid with arrival times: each move waits until a room opens, then costs one step.

export const template = {
  category: 'Graph',
  pattern: 'Earliest arrival with a heap',
  templateName: 'grid-earliest-arrival',
  title: 'Find minimum time to reach last room I',
  similarProblems: [
    { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra over weighted edges' },
    { number: 1971, title: 'Find if Path Exists in Graph', relation: 'similar_to', pattern: 'reachability over a grid or graph' },
  ],
  code: `import heapq

def earliest_arrival(grid):
    rows, cols = len(grid), len(grid[0])
    INF = float("inf")
    dist = [[INF] * cols for _ in range(rows)]
    dist[0][0] = 0
    heap = [(0, 0, 0)]
    while heap:
        t, r, c = heapq.heappop(heap)
        if (r, c) == (rows - 1, cols - 1):
            return t
        if t > dist[r][c]:
            continue
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                # wait until the room opens, then spend one step
                nt = max(t, grid[nr][nc]) + 1
                if nt < dist[nr][nc]:
                    dist[nr][nc] = nt
                    heapq.heappush(heap, (nt, nr, nc))
    return -1
`,
  commonChanges: [
    { name: 'Step cost', text: 'Alternate between one and two steps to change the cost per move.' },
  ],
  patterns: [
    { name: 'Dijkstra on time', text: 'Earliest arrival is a shortest path where waiting is allowed.' },
  ],
};
