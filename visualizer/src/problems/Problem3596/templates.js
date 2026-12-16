// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grid Dijkstra with a parity bit: the cost of entering a cell depends on the move count.

const SIMILAR = [
  { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'grid Dijkstra where the cost of a step is the state value' },
  { number: 1368, title: 'Minimum Cost to Make at Least One Valid Path in a Grid', relation: 'similar_to', pattern: '0-1 style grid search with a cost per move' },
];

const CODE = `import heapq

def min_alternating_cost(rows, cols, entry_cost):
    INF = float("inf")
    best = [[[INF, INF] for _ in range(cols)] for _ in range(rows)]
    best[0][0][0] = entry_cost(0, 0)
    heap = [(best[0][0][0], 0, 0, 0)]    # (cost, row, col, parity of moves)
    while heap:
        cost, r, c, p = heapq.heappop(heap)
        if cost > best[r][c][p]:
            continue
        for dr, dc in ((1, 0), (0, 1)):  # the step direction depends on parity
            nr, nc = r + dr, c + dc
            if nr < rows and nc < cols:
                np_ = 1 - p
                nxt = cost + entry_cost(nr, nc)
                if nxt < best[nr][nc][np_]:
                    best[nr][nc][np_] = nxt
                    heapq.heappush(heap, (nxt, nr, nc, np_))
    return min(best[rows - 1][cols - 1])
`;

export const template = {
  category: 'Graph Search',
  pattern: 'Grid Dijkstra with a parity state',
  templateName: 'grid-parity-dijkstra',
  title: 'Minimum cost path with alternating directions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction rule', text: 'Change the allowed moves for each parity to match the new rule.' },
    { name: 'Cost per cell', text: 'Swap the entry cost function; the search does not change.' },
  ],
  patterns: [
    { name: 'Parity as state', text: 'Each cell is stored once per parity, so the same cell can be reached with two different rules.' },
    { name: 'Settle by cost', text: 'A heap always pops the cheapest unsettled state, so the first arrival at the goal is final.' },
  ],
};
