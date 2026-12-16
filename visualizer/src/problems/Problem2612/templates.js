// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a BFS over positions, where each move jumps a block of fixed length and only unvisited cells are reached.

const SIMILAR = [
  { number: 1345, title: 'Jump Game IV', relation: 'similar_to', pattern: 'BFS over jump destinations, each visited once' },
  { number: 45, title: 'Jump Game II', relation: 'similar_to', pattern: 'layer-by-layer reach with fixed moves' },
];

const CODE = `from collections import deque

def min_reverse_operations(n, p, banned, k):
    blocked = set(banned)
    # reachable positions in the reversed view move by k with the same parity
    dist = [-1] * n
    dist[p] = 0
    queue = deque([p])
    while queue:
        i = queue.popleft()
        lo = max(k - 1 - i, i - k + 1)
        hi = min(2 * n - k - 1 - i, i + k - 1)
        for j in range(lo, hi + 1, 2):
            if dist[j] == -1 and j not in blocked:
                dist[j] = dist[i] + 1
                queue.append(j)
    return dist
`;

export const template = {
  category: 'Graph',
  pattern: 'BFS with range jumps',
  templateName: 'bfs-reachable-range-skip',
  title: 'Minimum reverse operations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Block length', text: 'Change k; the reachable range and parity rule come from k.' },
    { name: 'Blocked cells', text: 'Skip blocked positions so they are never enqueued.' },
  ],
  patterns: [
    { name: 'Visit once', text: 'Each position gets its distance the first time it is reached in BFS.' },
    { name: 'Skip with a set', text: 'Keep the reachable positions in a sorted set so each range is cleared in one step.' },
  ],
};
