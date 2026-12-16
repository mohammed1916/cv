// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the functional-graph walk: each node has at most one out-edge, so a walk either ends or enters a cycle.

const SIMILAR = [
  { number: 141, title: 'Linked List Cycle', relation: 'similar_to', pattern: 'follow one pointer per node and detect a repeat' },
  { number: 207, title: 'Course Schedule', relation: 'similar_to', pattern: 'walk a directed graph and track visit state to find a cycle' },
];

const CODE = `def longest_cycle(edges):
    n = len(edges)
    owner = [-1] * n                  # which walk first reached each node
    step = [-1] * n                   # the step at which it was reached
    best = -1
    for s in range(n):
        if owner[s] != -1:
            continue
        node, k = s, 0
        while node != -1 and owner[node] == -1:
            owner[node] = s
            step[node] = k
            k += 1
            node = edges[node]
        if node != -1 and owner[node] == s:    # the walk looped back into itself
            best = max(best, k - step[node])
    return best
`;

export const template = {
  category: 'Graphs',
  pattern: 'Functional graph, each node walked once',
  templateName: 'functional-graph-cycle',
  title: 'Longest cycle when every node has at most one out-edge',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Shortest cycle', text: 'Take the minimum cycle length instead of the maximum.' },
    { name: 'Out-degree', text: 'If nodes can have several out-edges, switch to a general cycle search.' },
    { name: 'No cycle', text: 'Return the sentinel when every walk ends at a dead end.' },
  ],
  patterns: [
    { name: 'Mark by start', text: 'Each node is tagged with the walk that reached it, so no node is walked twice.' },
    { name: 'Cycle length from steps', text: 'When a walk meets its own tag, the cycle length is the step difference.' },
    { name: 'Linear time', text: 'Every node is visited once overall, despite many starts.' },
  ],
};
