// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is binary search on the answer: test a candidate value with a BFS feasibility check, then halve the range.

const SIMILAR = [
  { number: 1631, title: 'Path With Minimum Effort', relation: 'variation_of', pattern: 'minimise the largest step on a grid path, found by the same search on a threshold' },
  { number: 1102, title: 'Path With Maximum Minimum Value', relation: 'variation_of', pattern: 'the same grid walk, but the threshold is maximised instead of minimised' },
  { number: 407, title: 'Trapping Rain Water II', relation: 'similar_to', pattern: 'a grid search that expands outward from the border through cells that a level can pass' },
];

const CODE = `from collections import deque

def swim_in_water(grid):
    n = len(grid)

    def reachable(limit):
        if grid[0][0] > limit:
            return False
        seen = [[False] * n for _ in range(n)]
        seen[0][0] = True
        queue = deque([(0, 0)])
        while queue:
            r, c = queue.popleft()
            if (r, c) == (n - 1, n - 1):
                return True
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and not seen[nr][nc] and grid[nr][nc] <= limit:
                    seen[nr][nc] = True
                    queue.append((nr, nc))
        return False

    low, high = 0, n * n - 1
    while low < high:
        middle = (low + high) // 2
        if reachable(middle):
            high = middle
        else:
            low = middle + 1
    return low
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search on the answer with a BFS feasibility check',
  templateName: 'binary-search-on-answer-bfs',
  title: 'Swim in rising water',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Objective direction', text: 'To maximise the minimum instead of minimising the maximum, flip the comparison inside the feasibility check and the direction of the halving.' },
    { name: 'Feasibility test', text: 'Replace the BFS with any reachability or counting check that is monotone in the candidate value; the search loop stays the same.' },
    { name: 'Search range', text: 'Choose the bounds from the problem limits, such as the largest cell value, so the answer is always inside the range.' },
  ],
  patterns: [
    { name: 'Monotone yes/no test', text: 'If a candidate works, every larger candidate works too, so the least working value can be found by halving the range.' },
    { name: 'Feasibility by flood', text: 'A BFS or DFS from the start, restricted to cells under the candidate limit, decides the yes/no question in linear time over the grid.' },
    { name: 'Fresh visited set per test', text: 'Each candidate needs its own visited marks, because a previous test used a different limit and its marks would be wrong.' },
  ],
};
