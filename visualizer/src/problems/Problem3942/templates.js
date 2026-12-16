// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the breadth-first search over permutations: each move is one allowed operation.

const SIMILAR = [
  { number: 60, title: 'Permutation Sequence', relation: 'similar_to', pattern: 'enumerate permutations in a fixed order' },
  { number: 2531, title: 'Make Number of Distinct Characters Equal', relation: 'similar_to', pattern: 'count operations on a small state space' },
];

const CODE = `from collections import deque

def min_operations_to_sort(p, moves):
    start = tuple(p)
    goal = tuple(sorted(p))
    dist = {start: 0}
    queue = deque([start])
    while queue:
        state = queue.popleft()
        if state == goal:
            return dist[state]
        for nxt in moves(state):
            if nxt not in dist:
                dist[nxt] = dist[state] + 1
                queue.append(nxt)
    return -1
`;

export const template = {
  category: 'Graphs',
  pattern: 'Breadth-first over states',
  templateName: 'permutation-bfs',
  title: 'Minimum operations to sort a permutation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Allowed move', text: 'Change the generator of next states for the operation in the task.' },
    { name: 'Goal', text: 'Change the goal state when the target is not the sorted order.' },
    { name: 'Cost', text: 'Use Dijkstra instead when moves have different costs.' },
  ],
  patterns: [
    { name: 'Level order', text: 'The first time a state is reached gives its fewest moves.' },
    { name: 'Visited map', text: 'Store the distance for each state to avoid repeats.' },
    { name: 'Early exit', text: 'Stop when the goal is dequeued.' },
  ],
};
