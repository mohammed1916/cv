// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the binary search on the answer with a greedy feasibility check using a heap.

const SIMILAR = [
  { number: 630, title: 'Course Schedule III', relation: 'similar_to', pattern: 'greedy with a max-heap that drops the costliest item' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Feasibility', text: 'Replace the feasibility test with the greedy check the statement requires.' },
    { name: 'Bounds', text: 'Change the search range when the answer has a different upper limit.' },
  ],
  patterns: [
    { name: 'Monotone answer', text: 'If a time works, every later time works, so binary search applies.' },
    { name: 'Heap in check', text: 'The check uses a heap to pick which work to do first.' },
  ],
};
