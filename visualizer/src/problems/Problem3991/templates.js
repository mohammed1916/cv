export const template = {
  category: 'Graph search',
  pattern: 'Shortest path over states',
  templateName: 'bfs-over-states',
  title: 'Shortest path over states (breadth-first search)',
  similarProblems: [
    { number: '969', title: 'Pancake Sorting', relation: 'variation_of', pattern: 'Sort by prefix flips; the same prefix-reversal move, with every length allowed.' },
    { number: '773', title: 'Sliding Puzzle', relation: 'similar_to', pattern: 'Board arrangements are states; each slide is a move; the fewest slides is a BFS distance.' },
    { number: '752', title: 'Open the Lock', relation: 'similar_to', pattern: 'Dial combinations are states; each turn is a move; BFS skips dead ends.' },
    { number: '127', title: 'Word Ladder', relation: 'similar_to', pattern: 'Words are states; a one-letter change is a move; BFS gives the shortest chain.' },
    { number: '433', title: 'Minimum Genetic Mutation', relation: 'similar_to', pattern: 'Gene strings are states; a one-letter mutation from the bank is a move.' },
  ],
  code: `from collections import deque

def shortest_moves(start, is_target, moves):
    if start is None or len(start) == 0:
        return -1
    if is_target(start):
        return 0
    dist = {start: 0}
    queue = deque([start])
    while queue:
        cur = queue.popleft()
        for nxt in moves(cur):
            if nxt in dist:
                continue
            dist[nxt] = dist[cur] + 1
            if is_target(nxt):
                return dist[nxt]
            queue.append(nxt)
    return -1`,
  commonChanges: [
    { name: 'State', text: 'Use a hashable state: a tuple for arrangements, a string for words, a tuple of coordinates for grids.' },
    { name: 'Moves', text: 'Replace the moves generator with the problem rule: prefix reversals, a one-letter change, a slide, or a knight jump.' },
    { name: 'Target', text: 'Replace is_target with the goal test; for sorting it is the identity arrangement.' },
    { name: 'Blocked states', text: 'Pass blocked or forbidden states into the moves generator, or put them in dist before the search starts.' },
    { name: 'Weighted moves', text: 'If moves cost different amounts, BFS no longer applies; use Dijkstra with a heap.' },
  ],
  patterns: [
    { name: 'Common for loop', text: 'for nxt in moves(cur): enumerates every legal successor of the current state once per expansion.' },
    { name: 'Recursive call', text: 'A recursive depth-first version calls itself on each successor with the budget reduced by one and returns true as soon as one call succeeds; it needs a visited or best-budget table to avoid repeating states.' },
    { name: 'Index checks (i + 1, i - 1)', text: 'When moves are built from positions, check 0 <= i + 1 < n before reading the right neighbour and 0 <= i - 1 before reading the left one; out-of-range moves are skipped, not clamped.' },
    { name: 'Null checks', text: 'Return -1 when the start is missing or empty, unless the problem defines an empty answer; check before any state is hashed.' },
    { name: 'Fallback', text: 'If the queue empties without reaching the target, the target is unreachable and the answer is -1.' },
  ],
}
