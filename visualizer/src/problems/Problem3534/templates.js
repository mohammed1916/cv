// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a breadth-first search over a graph built from sorted values and a maximum gap.

const SIMILAR = [
  { number: 1926, title: 'Nearest Exit from Entrance in Maze', relation: 'similar_to', pattern: 'breadth-first search for the fewest steps' },
  { number: 127, title: 'Word Ladder', relation: 'similar_to', pattern: 'breadth-first search over a graph built on the fly' },
];

const CODE = `from collections import deque

def fewest_edges(values, max_diff, queries):
    order = sorted(range(len(values)), key=lambda i: values[i])
    pos = {idx: k for k, idx in enumerate(order)}
    answers = []
    for s, t in queries:
        # neighbours in sorted order, within the allowed gap
        dist = {s: 0}
        queue = deque([s])
        while queue:
            u = queue.popleft()
            for step in (-1, 1):
                k = pos[u] + step
                if 0 <= k < len(order):
                    v = order[k]
                    if abs(values[v] - values[u]) <= max_diff and v not in dist:
                        dist[v] = dist[u] + 1
                        queue.append(v)
        answers.append(dist.get(t, -1))
    return answers
`;

export const template = {
  category: 'Graph',
  pattern: 'Breadth-first search on a sorted graph',
  templateName: 'sorted-bfs-query',
  title: 'Fewest edges between nodes on a value line',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Edge rule', text: 'Change the gap test to match a different adjacency rule.' },
    { name: 'Query', text: 'Compute all distances once when many queries share a source.' },
    { name: 'Output', text: 'Return the path instead of its length when the output needs it.' },
  ],
  patterns: [
    { name: 'Shortest by layers', text: 'A breadth-first search finds the fewest edges in unweighted graphs.' },
    { name: 'Sorted neighbours', text: 'Only nearby values in sorted order need to be checked.' },
  ],
};
