// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a bitmask DP over placed nodes: each new node takes the next position and adds its score.

const SIMILAR = [
  { number: 207, title: 'Course Schedule', relation: 'similar_to', pattern: 'topological order of a directed acyclic graph' },
  { number: 210, title: 'Course Schedule II', relation: 'variation_of', pattern: 'build an order that respects the edges' },
];

const CODE = `def max_profit_topo(n, edges, score):
    pred = [0] * n                 # bitmask of predecessors for each node
    for u, v in edges:
        pred[v] |= 1 << u
    NEG = float("-inf")
    dp = [NEG] * (1 << n)
    dp[0] = 0
    for mask in range(1 << n):
        if dp[mask] == NEG:
            continue
        pos = bin(mask).count("1") + 1
        for v in range(n):
            if mask >> v & 1:
                continue
            if pred[v] & mask != pred[v]:
                continue
            nxt = mask | (1 << v)
            dp[nxt] = max(dp[nxt], dp[mask] + score[v] * pos)
    return max(dp)
`;

export const template = {
  category: 'Graph',
  pattern: 'Bitmask DP over topological order',
  templateName: 'bitmask-topo-dp',
  title: 'Best score from a valid topological order',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score rule', text: 'Change the position multiplier when the score formula differs.' },
    { name: 'Edges', text: 'Change the predecessor test when edges mean something else.' },
    { name: 'Size', text: 'Bitmask DP suits small node counts, so change the method when the graph is large.' },
  ],
  patterns: [
    { name: 'Subset state', text: 'The mask records which nodes are already placed.' },
    { name: 'Ready nodes only', text: 'A node is placed only when all its predecessors are in the mask.' },
  ],
};
