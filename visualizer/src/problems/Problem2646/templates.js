// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count how often each node is used by the trips, then run a tree DP that halves a node only when its neighbours are not halved.

const SIMILAR = [
  { number: 337, title: 'House Robber III', relation: 'similar_to', pattern: 'tree DP where neighbours interact' },
  { number: 1490, title: 'Clone N-ary Tree', relation: 'similar_to', pattern: 'walk a tree to visit every node' },
  { number: 2538, title: 'Difference Between Maximum and Minimum Price Sum', relation: 'similar_to', pattern: 'tree DP with a price per node' },
];

const CODE = `usage = count_trip_usage(n, edges, trips)     # times each node is on a trip
def dp(node, parent):
    # (best total if node is halved, best total if node is kept)
    halved = usage[node] * price[node] // 2
    kept = usage[node] * price[node]
    for child in adj[node]:
        if child == parent: continue
        child_halved, child_kept = dp(child, node)
        halved += child_kept                       # a halved node forces kept neighbours
        kept += min(child_halved, child_kept)
    return halved, kept
return min(dp(0, -1))
`;

export const template = {
  category: 'Tree',
  pattern: 'Count node usage, then tree dynamic programming',
  templateName: 'usage-tree-dp',
  title: 'Minimize the Total Price of the Trips',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Halving rule', text: 'Only a node with no halved neighbour may be halved.' },
    { name: 'Trip count', text: 'Repeated trips increase a node’s usage.' },
    { name: 'Root choice', text: 'Any root works for a tree.' },
  ],
  patterns: [
    { name: 'Usage first', text: 'Count how often each node is used.' },
    { name: 'Two states', text: 'Each node is either halved or kept.' },
    { name: 'Tree DP', text: 'Children are combined into the parent’s two states.' },
  ],
};
