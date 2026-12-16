// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree walk from the root: multiply conversion factors along each path, modulo a prime.

const SIMILAR = [
  { number: 1557, title: 'Minimum Number of Vertices to Reach All Nodes', relation: 'similar_to', pattern: 'a tree walk from the root' },
  { number: 1376, title: 'Time Needed to Inform All Employees', relation: 'similar_to', pattern: 'accumulate a value down a tree from the root' },
];

const CODE = `from collections import deque

MOD = 10**9 + 7

def unit_conversions(n, edges):
    # edges: (parent, child, factor) meaning 1 parent = factor child
    graph = {i: [] for i in range(n)}
    for u, v, f in edges:
        graph[u].append((v, f))
    value = [0] * n
    value[0] = 1
    queue = deque([0])
    while queue:
        u = queue.popleft()
        for v, f in graph[u]:
            value[v] = value[u] * f % MOD
            queue.append(v)
    return value
`;

export const template = {
  category: 'Tree',
  pattern: 'Accumulate factors down a tree',
  templateName: 'tree-factor-walk',
  title: 'Conversion amounts along a unit tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Invert the factor when the edge points the other way.' },
    { name: 'Modulus', text: 'Change the prime when the output modulus differs.' },
    { name: 'Root', text: 'Change the start node when the reference unit is different.' },
  ],
  patterns: [
    { name: 'Path product', text: 'Each node value is its parent value times the edge factor.' },
    { name: 'Breadth walk', text: 'A queue visits each node once from the root.' },
  ],
};
