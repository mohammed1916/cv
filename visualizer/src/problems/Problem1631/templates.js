// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Run Dijkstra where a path costs its largest height step, expanding the cheapest route first.

const SIMILAR = [
  { number: 778, title: 'Swim in Rising Water', relation: 'variation_of', pattern: 'minimize the largest value on a path' },
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'shortest path with a rule on the route' },
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra with a priority queue' },
];

const CODE = `heap = [(0, 0, 0)]                     # (effort so far, row, col)
while heap:
    effort, r, c = heappop(heap)
    if (r, c) == target: return effort
    for nr, nc in neighbours(r, c):
        step = abs(h[r][c] - h[nr][nc])
        heappush(heap, (max(effort, step), nr, nc))
`;

export const template = {
  category: 'Graph',
  pattern: 'Dijkstra on the largest step',
  templateName: 'min-max-dijkstra',
  title: 'Path With Minimum Effort',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost rule', text: 'Replace max with sum to get the usual shortest path.' },
    { name: 'Grid size', text: 'A grid of heights can use a binary search with a reachability check instead.' },
    { name: 'Edge weights', text: 'The step height is the edge weight in the cost.' },
  ],
  patterns: [
    { name: 'Bottleneck cost', text: 'A path costs its largest edge, not the sum.' },
    { name: 'Priority queue', text: 'The cheapest effort route is expanded first.' },
    { name: 'First arrival is best', text: 'The first time the target is popped is its best effort.' },
  ],
};
