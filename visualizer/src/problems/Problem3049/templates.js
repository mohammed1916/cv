// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `import heapq

def earliest_second(nums, change_indices):
    def feasible(limit):
        # placeholder: replace with the greedy check from the statement
        # a max-heap of pending work lets the check pick the costliest item first
        heap = []
        for t in range(1, limit + 1):
            heapq.heappush(heap, -change_indices[t - 1])
        return bool(heap)
    lo, hi = 1, len(change_indices)
    if not feasible(hi):
        return -1
    while lo < hi:
        mid = (lo + hi) // 2
        if feasible(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Binary search on the answer with a heap check',
  templateName: 'search-answer-heap-check',
  title: 'Earliest second to mark indices',
  similarProblems: [
    { number: 3048, title: 'Earliest Second to Mark Indices I', relation: 'variation_of', pattern: 'same marking goal with only decrements' },
    { number: 630, title: 'Course Schedule III', relation: 'similar_to', pattern: 'greedy with a max-heap that drops the costliest item' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Only decrement', text: 'Without resets, each index just needs its value spent in time, as in version I.' },
    { name: 'Binary search bound', text: 'Because more time never hurts, search the earliest second with a yes-or-no check.' },
  ],
  patterns: [
    { name: 'Check a second', text: 'For a fixed horizon, decide whether every index can be zeroed and marked in time.' },
    { name: 'Heap of costs', text: 'Keep the costs of reset choices in a heap and drop the weakest when time runs short.' },
  ],
};
