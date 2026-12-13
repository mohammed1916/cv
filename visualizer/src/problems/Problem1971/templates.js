// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the breadth-first search from one vertex over an adjacency list: mark a vertex when it is queued, then expand the queue front.

const SIMILAR = [
  { number: 323, title: 'Number of Connected Components in an Undirected Graph', relation: 'variation_of', pattern: 'the same traversal, but it starts a new search from every unmarked vertex and counts the starts' },
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'the graph is given as an adjacency matrix, and each traversal marks one whole province' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'the neighbours are grid cells, and the search marks every land cell it can reach' },
];

const CODE = `from collections import deque

def valid_path(n, edges, source, destination):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    visited = [False] * n
    visited[source] = True
    queue = deque([source])
    while queue:
        u = queue.popleft()
        if u == destination:
            return True
        for v in adj[u]:
            if not visited[v]:
                visited[v] = True
                queue.append(v)
    return False
`;

export const template = {
  category: 'Graph',
  pattern: 'Reachability by traversal from a source',
  templateName: 'graph-reachability-bfs',
  title: 'Find if path exists in graph',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target test', text: 'Change the stop condition from one destination to a set of targets, or to a count of reached vertices, and the traversal itself stays the same.' },
    { name: 'Directed edges', text: 'Add only one direction when adding an edge, so the adjacency list follows the arrows instead of working both ways.' },
    { name: 'Neighbour source', text: 'Build the neighbours from a grid or a matrix instead of an edge list, and the same queue expands cells in place of vertices.' },
  ],
  patterns: [
    { name: 'Mark when queued', text: 'A vertex is marked as soon as it is added to the queue, so it is never queued twice and the search stays linear in vertices plus edges.' },
    { name: 'Queue gives the order', text: 'A first-in first-out queue expands vertices in rings of increasing distance from the source.' },
    { name: 'Reached means connected', text: 'In an undirected graph, the vertices reached from the source are exactly those in its component, so one search answers the question.' },
  ],
};
