// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "import heapq\n\ndef modify_graph_edges(n, edges, source, destination, target):\n    inf_weight = 2000000000\n    edges = [list(e) for e in edges]\n    modifiable = [i for i, e in enumerate(edges) if e[2] == -1]\n    for i in modifiable:\n        edges[i][2] = inf_weight\n\n    def shortest():\n        graph = [[] for _ in range(n)]\n        for a, b, w in edges:\n            graph[a].append((b, w))\n            graph[b].append((a, w))\n        dist = [float('inf')] * n\n        dist[source] = 0\n        heap = [(0, source)]\n        while heap:\n            d, u = heapq.heappop(heap)\n            if d > dist[u]:\n                continue\n            for v, w in graph[u]:\n                if d + w < dist[v]:\n                    dist[v] = d + w\n                    heapq.heappush(heap, (dist[v], v))\n        return dist[destination]\n\n    if shortest() < target:\n        return []\n    for i in modifiable:\n        edges[i][2] = 1\n        d = shortest()\n        if d <= target:\n            edges[i][2] = 1 + target - d\n            break\n    return edges if shortest() == target else []\n";

export const template = {
  category: "Graph",
  pattern: "Graph",
  templateName: "modify-graph-edge-weights",
  title: "Modify Graph Edge Weights",
  similarProblems: [
    { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'Dijkstra shortest distance from one source' },
    { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'shortest path with a custom edge cost' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Directed edges', text: 'Add each edge to one adjacency list only if the graph is directed.' },
    { name: 'Weight bounds', text: 'Change the starting weight of open edges (1) or the parked weight if the allowed range changes.' },
  ],
  patterns: [{ name: 'Core idea', text: "Park every unknown edge at a huge weight, then open them one at a time until the shortest distance lands exactly on the target." }],
};
