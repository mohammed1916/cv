// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a reachability walk on a graph: remove a method only when no remaining method calls it from the root side.

export const template = {
  category: 'Graph',
  pattern: 'Reachability from a root',
  templateName: 'graph-reachability-removal',
  title: 'Remove methods from project',
  similarProblems: [
    { number: 1971, title: 'Find if Path Exists in Graph', relation: 'similar_to', pattern: 'reachability in a directed graph' },
    { number: 886, title: 'Possible Bipartition', relation: 'similar_to', pattern: 'graph traversal to mark nodes' },
  ],
  code: `from collections import deque

def methods_to_keep(n, calls, suspicious):
    graph = {i: [] for i in range(n)}
    for a, b in calls:
        graph[a].append(b)
    # everything reachable from the suspicious method is removed with it
    removed = set()
    dq = deque([suspicious])
    while dq:
        u = dq.popleft()
        if u in removed:
            continue
        removed.add(u)
        dq.extend(graph[u])
    return [i for i in range(n) if i not in removed]
`,
  commonChanges: [
    { name: 'Direction', text: 'Reverse the edges when the question asks about callers instead of callees.' },
  ],
  patterns: [
    { name: 'Closure walk', text: 'Collect every node reachable from the start, then keep or drop the rest.' },
  ],
};
