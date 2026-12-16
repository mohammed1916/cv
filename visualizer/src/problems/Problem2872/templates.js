// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a bottom-up tree pass: cut a child subtree whenever its sum is divisible by k, and count the cuts.

const SIMILAR = [
  { number: 1522, title: 'Diameter of N-Ary Tree', relation: 'similar_to', pattern: 'bottom-up sums or counts from children' },
  { number: 1339, title: 'Maximum Product of Splitted Binary Tree', relation: 'similar_to', pattern: 'subtree sums computed from the leaves' },
];

const CODE = `from collections import defaultdict

def max_k_divisible_components(n, edges, values, k):
    adj = defaultdict(list)
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    count = 0
    def dfs(u, parent):
        nonlocal count
        total = values[u]
        for v in adj[u]:
            if v != parent:
                total += dfs(v, u)
        if total % k == 0:
            count += 1               # cut the subtree here; its sum is a component
            return 0
        return total
    dfs(0, -1)
    return count
`;

export const template = {
  category: 'Tree',
  pattern: 'Bottom-up subtree sums',
  templateName: 'subtree-sum-cut',
  title: 'Maximum number of K-divisible components',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Divisor', text: 'Change k; a subtree is cut when its sum is divisible by it.' },
    { name: 'Value rule', text: 'Change what each node contributes to its subtree sum.' },
  ],
  patterns: [
    { name: 'Children first', text: 'A subtree is decided once all its children are handled.' },
    { name: 'Cut and reset', text: 'A cut subtree contributes nothing to its parent.' },
  ],
};
