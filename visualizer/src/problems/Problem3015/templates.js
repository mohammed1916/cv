// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `from collections import deque

def houses_at_distance(n, x, y, d):
    # graph: a line 1..n plus one extra edge between x and y
    adj = {i: [] for i in range(1, n + 1)}
    for i in range(1, n):
        adj[i].append(i + 1)
        adj[i + 1].append(i)
    adj[x].append(y)
    adj[y].append(x)
    counts = [0] * (n + 1)
    for src in range(1, n + 1):
        dist = {src: 0}
        q = deque([src])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if v not in dist:
                    dist[v] = dist[u] + 1
                    q.append(v)
        for v in range(1, n + 1):
            if v != src and dist[v] == d:
                counts[v] += 1
    return counts[1:]
`;

export const template = {
  category: 'Graphs',
  pattern: 'BFS from every source',
  templateName: 'bfs-from-each-source',
  title: 'Count the number of houses at a certain distance',
  similarProblems: [
    { number: 3017, title: "Count the Number of Houses at a Certain Distance II", relation: "variation_of", pattern: "same task, larger input" },
    { number: 1334, title: "Find the City With the Smallest Number of Neighbors at a Threshold Distance", relation: "similar_to", pattern: "all-pairs shortest distances" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Extra edges", text: "Change the extra connection when the graph has a different shape." },
    { name: "Output", text: "Return the count for one source, or the total, depending on the question." },
  ],
  patterns: [
    { name: "Unweighted BFS", text: "All edges cost one, so BFS gives shortest distances." },
    { name: "Per-source count", text: "Each source keeps its own distance table." },
    { name: "Two paths", text: "The distance is the line distance or a route through the extra street." },
  ],
};
