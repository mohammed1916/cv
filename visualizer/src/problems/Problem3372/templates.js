// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree distance table: count the target nodes after joining, using distances from each node to every other.

export const template = {
  category: 'Tree',
  pattern: 'Distance counts with BFS',
  templateName: 'tree-distance-count',
  title: 'Maximize the number of target nodes after connecting trees I',
  similarProblems: [
    { number: 1245, title: 'Tree Diameter', relation: 'similar_to', pattern: 'BFS distances over a tree' },
    { number: 1971, title: 'Find if Path Exists in Graph', relation: 'similar_to', pattern: 'reachability over a graph' },
  ],
  code: `from collections import deque

def max_targets(tree1, tree2, k):
    def distances(edges, n):
        graph = [[] for _ in range(n)]
        for a, b in edges:
            graph[a].append(b)
            graph[b].append(a)
        table = []
        for s in range(n):
            dist = [-1] * n
            dist[s] = 0
            dq = deque([s])
            while dq:
                u = dq.popleft()
                for v in graph[u]:
                    if dist[v] < 0:
                        dist[v] = dist[u] + 1
                        dq.append(v)
            table.append(dist)
        return table
    d1 = distances(tree1, len(tree1) + 1)
    return max(sum(1 for x in row if x <= k) for row in d1)
`,
  commonChanges: [
    { name: 'Edge limit', text: 'Change the distance limit k; the distance table stays the same.' },
  ],
  patterns: [
    { name: 'Distance table', text: 'Run BFS from each node once, then count nodes within the limit.' },
  ],
};
