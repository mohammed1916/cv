// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a layered search over pairs of outer ends with a visited-node mask.

const SIMILAR = [
  { number: 5, title: 'Longest Palindromic Substring', relation: 'similar_to', pattern: 'grow a palindrome outward from both ends' },
  { number: 516, title: 'Longest Palindromic Subsequence', relation: 'similar_to', pattern: 'a palindrome built from matching outer pairs' },
];

const CODE = `def longest_palindromic_path(n, edges, label):
    adj = [[] for _ in range(n)]
    for a, b in edges:
        adj[a].append(b)
        adj[b].append(a)
    # state (u, v, mask): outer ends u and v, mask holds every node used so far
    level = {}
    for u in range(n):
        level[(u, u, 1 << u)] = 1
    for u in range(n):
        for v in adj[u]:
            if label[u] == label[v]:
                level[(u, v, (1 << u) | (1 << v))] = 2
    best = max(level.values(), default=0)
    while level:
        nxt = {}
        for (u, v, mask), size in level.items():
            for a in adj[u]:
                for b in adj[v]:
                    if a != b and not mask >> a & 1 and not mask >> b & 1 and label[a] == label[b]:
                        key = (a, b, mask | (1 << a) | (1 << b))
                        nxt[key] = max(nxt.get(key, 0), size + 2)
        level = nxt
        best = max(best, max(level.values(), default=0))
    return best
`;

export const template = {
  category: 'Graph Search',
  pattern: 'Layered search over pairs of ends',
  templateName: 'palindrome-ends-mask',
  title: 'Longest palindromic path in a graph',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Label rule', text: 'Change the label comparison when the palindrome is judged on another property.' },
    { name: 'Odd centre', text: 'Start with single nodes to allow one centre node in the middle.' },
  ],
  patterns: [
    { name: 'Grow from the ends', text: 'Each layer adds a matching pair at the two ends, like a palindrome grown outward.' },
    { name: 'Visited mask', text: 'A bitmask stops a path from reusing a node.' },
  ],
};
