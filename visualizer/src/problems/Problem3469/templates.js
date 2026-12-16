// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a memoized search over (next index, leftover front), removing two of three at a time.

const SIMILAR = [
  { number: 1406, title: 'Stone Game III', relation: 'similar_to', pattern: 'memoized choice over the next few items' },
  { number: 1388, title: 'Pizza With 3n Slices', relation: 'similar_to', pattern: 'choose from a window of upcoming items' },
];

const CODE = `from functools import lru_cache

def min_cost_remove(nums):
    n = len(nums)

    @lru_cache(maxsize=None)
    def solve(nxt, front):
        # front is -1 for none, else the index of a leftover element
        if front == -1 and nxt >= n:
            return 0
        pool = ([front] if front != -1 else []) + list(range(nxt, min(n, nxt + 2)))
        if len(pool) < 2:
            return float("inf") if pool else 0
        best = float("inf")
        for i in range(len(pool)):
            for j in range(i + 1, len(pool)):
                a, b = pool[i], pool[j]
                rest = [x for x in pool if x not in (a, b)]
                cost = max(nums[a], nums[b])
                new_front = rest[0] if rest else -1
                new_next = nxt + 2 if front == -1 else nxt + 1
                best = min(best, cost + solve(min(new_next, n), new_front))
        return best

    return solve(0, -1)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Memoized search over a small window',
  templateName: 'memo-window-removal',
  title: 'Cheapest way to remove elements in pairs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window size', text: 'Change the look-ahead window when more or fewer items are visible.' },
    { name: 'Cost rule', text: 'Change the cost of each removal to match the rule.' },
    { name: 'State', text: 'Add a field to the state when the leftover count changes.' },
  ],
  patterns: [
    { name: 'Small state', text: 'Only the next index and one leftover are needed to continue.' },
    { name: 'Memoize', text: 'Caching each state keeps the search from repeating work.' },
  ],
};
