// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is rerooting a tree: count valid roots for one fixed root, then move the count across each edge.

const SIMILAR = [
  { number: 310, title: 'Minimum Height Trees', relation: 'similar_to', pattern: 'move a count across edges of a tree' },
  { number: 834, title: 'Sum of Distances in Tree', relation: 'similar_to', pattern: 'reroot the answer from parent to child' },
];

const CODE = `def root_count(edges, guesses, k):
    n = len(edges) + 1
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    guessed = set(map(tuple, guesses))     # (parent, child) pairs guessed by Bob
    # count the guesses that hold when node 0 is the root
    correct = 0
    seen = {0}
    stack = [0]
    while stack:
        u = stack.pop()
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                correct += (u, v) in guessed
                stack.append(v)
    # moving the root across one edge flips only that edge's guess
    return correct >= k
`;

export const template = {
  category: 'Tree',
  pattern: 'Rerooting a tree count',
  templateName: 'reroot-edge-flip',
  title: 'Count number of possible root nodes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Threshold', text: 'Change k; the answer counts roots whose correct guesses reach at least k.' },
    { name: 'Guess direction', text: 'Store guesses as directed pairs, so a flip changes only one direction.' },
  ],
  patterns: [
    { name: 'Count once, then move', text: 'Compute the count for one root, then update it across each edge.' },
    { name: 'Only one edge changes', text: 'Rerooting across an edge flips only that edge, so each step is constant work.' },
  ],
};
