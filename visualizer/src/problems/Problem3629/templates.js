// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a breadth-first search where each value class is opened once, so the teleport edges stay linear.

const SIMILAR = [
  { number: 1345, title: 'Jump Game IV', relation: 'variation_of', pattern: 'BFS with equal-value jumps, each value group used once' },
  { number: 45, title: 'Jump Game II', relation: 'similar_to', pattern: 'fewest jumps by levels of a breadth-first search' },
];

const CODE = `from collections import deque

def min_jumps(nums, is_prime_value):
    n = len(nums)
    dist = [-1] * n
    dist[0] = 0
    queue = deque([0])
    used_class = set()                   # each prime value is expanded only once
    while queue:
        i = queue.popleft()
        if i == n - 1:
            return dist[i]
        moves = [j for j in (i - 1, i + 1) if 0 <= j < n]
        p = nums[i]
        if is_prime_value(p) and p not in used_class:
            used_class.add(p)
            moves += [j for j in range(n) if nums[j] % p == 0 and j != i]
        for j in moves:
            if dist[j] == -1:
                dist[j] = dist[i] + 1
                queue.append(j)
    return -1
`;

export const template = {
  category: 'Graph Search',
  pattern: 'BFS with one-time class expansion',
  templateName: 'bfs-class-expansion',
  title: 'Minimum jumps to reach the end via prime teleportation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Teleport rule', text: 'Change the condition that links two indices when the teleport is defined differently.' },
    { name: 'Class limit', text: 'Expand a class again only when its level has changed, if the rule needs it.' },
  ],
  patterns: [
    { name: 'Level by level', text: 'The first time an index is reached is its fewest-jump count.' },
    { name: 'Expand a group once', text: 'Opening the same group twice adds no new shorter paths, so a set blocks it.' },
  ],
};
