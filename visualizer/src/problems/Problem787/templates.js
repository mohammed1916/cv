// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the layered relaxation method: run at most k + 1 rounds of edge relaxation, each round reading only the prices from the round before.

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'variation_of', pattern: 'shortest distances from one source over weighted directed edges, without a stop limit' },
  { number: 1514, title: 'Path with Maximum Probability', relation: 'similar_to', pattern: 'the same edge-relaxation loop, with the best value kept by a different comparison' },
  { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'a bounded search where each candidate value is checked against the best value stored for its node' },
];

const CODE = `def find_cheapest_price(n, flights, src, dst, k):
    prices = [float('inf')] * n
    prices[src] = 0
    for _ in range(k + 1):
        nxt = prices[:]
        for u, v, w in flights:
            if prices[u] + w < nxt[v]:
                nxt[v] = prices[u] + w
        prices = nxt
    return prices[dst] if prices[dst] != float('inf') else -1
`;

export const template = {
  category: 'Graph',
  pattern: 'Layered relaxation with a hop limit',
  templateName: 'bounded-hop-relaxation',
  title: 'Cheapest flights within K stops',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Hop limit', text: 'Change the number of rounds to match the allowed edge count; each round admits one more edge into every path.' },
    { name: 'Cost rule', text: 'Replace the addition with another combination of edge values, such as a maximum or a product, and keep the same comparison direction.' },
    { name: 'Return value', text: 'Return the cost to the target, or a sentinel such as -1 when no path exists within the limit, without changing the rounds.' },
  ],
  patterns: [
    { name: 'Round by round', text: 'Each round reads the previous round\'s prices, so a path in round i has used exactly i edges and the limit is enforced by the round count.' },
    { name: 'Copy before update', text: 'Updating a separate copy stops an edge from being used twice in the same round, which would silently allow extra stops.' },
    { name: 'Unreached stays unreached', text: 'Infinity marks nodes that no path has reached yet, so the final check distinguishes an unreachable target from a real price.' },
  ],
};
