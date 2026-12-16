// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the outward tree walk: traverse from a root and count edges that point the wrong way.

const SIMILAR = [
  { number: 310, title: 'Minimum Height Trees', relation: 'similar_to', pattern: 'a tree walk from a chosen root over the same edge list' },
  { number: 207, title: 'Course Schedule', relation: 'similar_to', pattern: 'directed edges decide what is reachable' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'a graph walk that marks each node visited once' },
];

const CODE = `def min_reorders(n, connections):
    adj = [[] for _ in range(n)]
    for a, b in connections:
        adj[a].append((b, 1))      # original direction: cost 1 if walked away from 0
        adj[b].append((a, 0))      # reverse direction: free
    seen = [False] * n
    stack = [0]
    seen[0] = True
    cost = 0
    while stack:
        node = stack.pop()
        for nxt, c in adj[node]:
            if not seen[nxt]:
                seen[nxt] = True
                cost += c
                stack.append(nxt)
    return cost
`;

export const template = {
  category: 'Graph',
  pattern: 'Outward walk with edge costs',
  templateName: 'outward-walk-edge-cost',
  title: 'Reorder edges so every node reaches the root',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Root choice', text: 'The walk starts at the fixed root; change the start node if the root moves.' },
    { name: 'Cost sign', text: 'Store a cost of 1 on the edge direction that needs a change and 0 on the other.' },
    { name: 'Undirected graph', text: 'If every edge is free, skip the costs and count the visited nodes instead.' },
  ],
  patterns: [
    { name: 'Two-direction edges', text: 'Each road is stored twice, once with its real cost and once free, so one walk sees both directions.' },
    { name: 'Visit once', text: 'A visited array stops the walk from counting an edge twice.' },
    { name: 'Walk from the root', text: 'Starting at the root makes each edge face the same way the walk goes.' },
  ],
};
