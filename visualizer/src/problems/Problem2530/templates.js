// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a max-heap: take the largest value, score it, and push back a reduced copy.

const SIMILAR = [
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'repeatedly pop the largest value from a max-heap' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'heap of candidates, read the top after k pops' },
];

const CODE = `import heapq

def maximal_score(nums, k):
    heap = [-x for x in nums]          # Python heapq is a min-heap, so negate
    heapq.heapify(heap)
    score = 0
    for _ in range(k):
        top = -heapq.heappop(heap)
        score += top
        heapq.heappush(heap, -((top + 2) // 3))
    return score
`;

export const template = {
  category: 'Heap',
  pattern: 'Max-heap greedy',
  templateName: 'max-heap-take-and-reduce',
  title: 'Maximal score after applying k operations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Reduction rule', text: 'Change the value pushed back after each pick; only the reduced value needs a new heap entry.' },
    { name: 'Stopping rule', text: 'Stop early when the heap is empty or the top value can no longer help.' },
  ],
  patterns: [
    { name: 'Greedy largest first', text: 'Each operation should take the best value currently available, so a max-heap gives it in logarithmic time.' },
    { name: 'Reinsert the result', text: 'A changed value re-enters the heap, so later picks see it.' },
  ],
};
