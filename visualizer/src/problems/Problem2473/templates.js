// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template runs Dijkstra from each start city, then takes the cheapest round trip that uses a route back to the start.

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra from one source over weighted edges' },
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'shortest path with a bounded number of edges' },
];

const CODE = `function minCostToBuyApples(n, roads, appleCost, k) {
  let best = Infinity
  for (let s = 0; s < n; s++) {
    const dist = dijkstra(n, roads, s)
    for (let j = 0; j < n; j++) {
      const cost = dist[j] + appleCost[j] + dist[j] * k
      if (dist[j] < Infinity && cost < best && j === s) best = cost
    }
  }
  return best
}`;

export const template = {
  category: 'Graph',
  pattern: 'Dijkstra from every start',
  templateName: 'dijkstra-all-starts',
  title: 'Minimum cost to buy apples',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Return trip', text: 'The trip back uses the same road cost, so it is counted with a multiplier.' },
    { name: 'Single city', text: 'A city with no roads can still be the start if its apple is cheap enough.' },
    { name: 'Unreachable', text: 'Cities without a path keep an infinite distance and are skipped.' },
  ],
  patterns: [
    { name: 'Shortest path per source', text: 'Dijkstra gives the cheapest distance from the chosen start.' },
    { name: 'Settle the closest city', text: 'Each step fixes the unsettled city with the smallest distance.' },
    { name: 'Compare candidates', text: 'The best total is the minimum over all valid start cities.' },
  ],
};
