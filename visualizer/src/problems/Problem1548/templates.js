// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a dynamic programme over a graph walk: each position keeps the best cost per node.

const SIMILAR = [
  { number: 787, title: 'Cheapest Flights Within K Stops', relation: 'similar_to', pattern: 'a layered walk where each step is one edge' },
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'shortest costs over a graph' },
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'general_pattern', pattern: 'a table of best cost per step and state' },
];

const CODE = `def most_similar(n, roads, names, target):
    adj = [[] for _ in range(n)]
    for a, b in roads:
        adj[a].append(b)
        adj[b].append(a)
    m = len(target)
    cost = [[0 if names[v] == target[0] else 1 for v in range(n)]]
    parent = [[-1] * n]
    for step in range(1, m):
        row, back = [], []
        for v in range(n):
            best, who = float("inf"), -1
            for u in adj[v]:
                c = cost[-1][u]
                if c < best:
                    best, who = c, u
            row.append(best + (0 if names[v] == target[step] else 1))
            back.append(who)
        cost.append(row)
        parent.append(back)
    end = min(range(n), key=lambda v: cost[-1][v])
    return cost[-1][end], end, parent
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Layered walk with per-node best cost',
  templateName: 'layered-walk-node-dp',
  title: 'Most similar path through a graph',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Walk length', text: 'The number of layers equals the target length; change the loop bound to match it.' },
    { name: 'Mismatch cost', text: 'Change the per-step cost function when a mismatch counts differently.' },
    { name: 'Path output', text: 'Keep the parent table so the chosen walk can be rebuilt from the end node.' },
  ],
  patterns: [
    { name: 'Layer by step', text: 'Each layer depends only on the previous one, so two rows of memory would also work.' },
    { name: 'Best predecessor', text: 'Each node takes the cheapest neighbour from the layer before.' },
    { name: 'Restore the path', text: 'Store the predecessor for every node and step to walk back from the best end.' },
  ],
};
