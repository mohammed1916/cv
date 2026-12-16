// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a depth count on a tree: the number of ways follows the parity of the deepest path's edges.

const SIMILAR = [
  { number: 1522, title: 'Diameter of N-Ary Tree', relation: 'similar_to', pattern: 'a depth search from the root' },
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'depth of nodes from the root' },
];

const CODE = `from collections import deque

MOD = 10**9 + 7

def ways_to_assign(n, edges):
    graph = {i: [] for i in range(1, n + 1)}
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    depth = {1: 0}
    queue = deque([1])
    while queue:
        u = queue.popleft()
        for v in graph[u]:
            if v not in depth:
                depth[v] = depth[u] + 1
                queue.append(v)
    k = max(depth.values())
    # each of the k path edges takes weight 1 or 2; the total must be odd
    ones = pow(2, k - 1, MOD) if k >= 1 else 0
    return ones
`;

export const template = {
  category: 'Tree',
  pattern: 'Depth and parity count',
  templateName: 'depth-parity-count',
  title: 'Ways to weight tree edges with an odd total',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Path', text: 'Change the path from the root to the target when the question changes.' },
    { name: 'Parity', text: 'Change the parity rule when the total must be even.' },
    { name: 'Modulus', text: 'Keep the modulus in each power when counts grow.' },
  ],
  patterns: [
    { name: 'Depth first', text: 'The answer depends on the number of edges on the deepest path.' },
    { name: 'Power of two', text: 'Each edge doubles the count, with a parity rule on the total.' },
  ],
};
