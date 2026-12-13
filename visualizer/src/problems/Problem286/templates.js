// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is multi-source breadth-first search: seed the queue with every source at distance zero, then expand one layer at a time.

const SIMILAR = [
  { number: 994, title: 'Rotting Oranges', relation: 'variation_of', pattern: 'several sources spread one step per minute, so a multi-source BFS gives the total time' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'scan a grid and flood each region with a traversal that marks visited cells' },
  { number: 127, title: 'Word Ladder', relation: 'similar_to', pattern: 'a shortest-path question answered by BFS layers, where each layer is one more step' },
];

const CODE = `from collections import deque

INF = 2147483647


def walls_and_gates(rooms):
    if not rooms or not rooms[0]:
        return rooms
    rows, cols = len(rooms), len(rooms[0])
    queue = deque()
    for r in range(rows):
        for c in range(cols):
            if rooms[r][c] == 0:
                queue.append((r, c))
    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if 0 <= nr < rows and 0 <= nc < cols and rooms[nr][nc] == INF:
                rooms[nr][nc] = rooms[r][c] + 1
                queue.append((nr, nc))
    return rooms
`;

export const template = {
  category: 'Graph',
  pattern: 'Multi-source BFS on a grid',
  templateName: 'multi-source-bfs',
  title: 'Walls and gates',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Source cells', text: 'Change which cells seed the queue (gates, rotten fruit, fire); the expansion loop stays the same.' },
    { name: 'Blocked cells', text: 'Change what counts as passable; only the neighbour test changes, while walls are never entered and never written.' },
    { name: 'Answer form', text: 'Return the largest distance, the number of layers, or a count of reached cells; the distances are recorded during the same traversal.' },
  ],
  patterns: [
    { name: 'Seed every source first', text: 'Putting all sources in the queue before the loop means each cell is reached from its nearest source, with no separate pass per source.' },
    { name: 'Distance from the parent', text: 'A new cell gets its parent distance plus one, which is valid because the queue visits cells in non-decreasing distance order.' },
    { name: 'Mark when enqueued', text: 'A cell is written as soon as it is queued, so it is never queued twice and each cell is processed once.' },
  ],
};
