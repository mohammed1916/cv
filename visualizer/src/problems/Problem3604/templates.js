// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is Dijkstra where an edge can only be used inside its time window.

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'settle the earliest-arriving node first with a heap' },
  { number: 1928, title: 'Minimum Cost to Reach Destination in Time', relation: 'similar_to', pattern: 'time is part of the state while searching' },
];

const CODE = `import heapq

def earliest_arrival(n, edges):
    # edge = (u, v, start, end): leave u no earlier than start, arrive at v by end
    adj = [[] for _ in range(n)]
    for u, v, s, e in edges:
        adj[u].append((v, s, e))
    best = [float("inf")] * n
    best[0] = 0
    heap = [(0, 0)]
    while heap:
        t, u = heapq.heappop(heap)
        if t > best[u]:
            continue
        if u == n - 1:
            return t
        for v, s, e in adj[u]:
            depart = max(t, s)           # wait until the window opens
            if depart + 1 <= e and depart + 1 < best[v]:
                best[v] = depart + 1
                heapq.heappush(heap, (best[v], v))
    return -1
`;

export const template = {
  category: 'Graph Search',
  pattern: 'Time-window Dijkstra',
  templateName: 'window-edge-dijkstra',
  title: 'Minimum time to reach destination in a directed graph',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Travel time', text: 'Change the arrival formula when an edge takes longer than one unit.' },
    { name: 'Waiting', text: 'Forbid waiting by requiring depart equal to the current time.' },
  ],
  patterns: [
    { name: 'Wait then go', text: 'Leaving early is never better than waiting until the edge opens.' },
    { name: 'Settle once', text: 'The first time a node is popped is its earliest arrival, so later entries are skipped.' },
  ],
};
