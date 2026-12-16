// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a breadth-first search over arrangements, where each move cuts a block and reinserts it.

const SIMILAR = [
  { number: 127, title: 'Word Ladder', relation: 'similar_to', pattern: 'breadth-first search where each step is one legal move' },
  { number: 773, title: 'Sliding Puzzle', relation: 'similar_to', pattern: 'breadth-first search over arrangements of tiles' },
];

const CODE = `from collections import deque

def min_split_merge_moves(start, target, neighbours):
    dist = {tuple(start): 0}
    queue = deque([tuple(start)])
    while queue:
        cur = queue.popleft()
        if cur == tuple(target):
            return dist[cur]
        for nxt in neighbours(cur):      # cut one block and reinsert it elsewhere
            if nxt not in dist:
                dist[nxt] = dist[cur] + 1
                queue.append(nxt)
    return -1
`;

export const template = {
  category: 'Graph Search',
  pattern: 'BFS over arrangements',
  templateName: 'arrangement-bfs',
  title: 'Split and merge array transformation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Move set', text: 'Change the neighbour generator when a move is defined differently.' },
    { name: 'Pruning', text: 'Add a bound on the search depth when the state space is large.' },
  ],
  patterns: [
    { name: 'Level search', text: 'The first time a state is reached is its fewest-move count.' },
    { name: 'Visited states', text: 'A seen-set stops the search from repeating an arrangement.' },
  ],
};
