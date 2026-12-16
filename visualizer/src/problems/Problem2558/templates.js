// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a max-heap loop: take the largest pile, leave its square root behind, and repeat k times.

const SIMILAR = [
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'repeatedly pop the largest value from a max-heap' },
  { number: 2530, title: 'Maximal Score After Applying K Operations', relation: 'similar_to', pattern: 'pick the largest value each step and push back a reduced copy' },
];

const CODE = `import heapq
import math

def remaining_gifts(gifts, k):
    heap = [-g for g in gifts]
    heapq.heapify(heap)
    for _ in range(k):
        top = -heapq.heappop(heap)
        heapq.heappush(heap, -math.isqrt(top))
    return -sum(heap)
`;

export const template = {
  category: 'Heap',
  pattern: 'Max-heap greedy',
  templateName: 'max-heap-reduce-top',
  title: 'Take gifts from the richest pile',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Reduction rule', text: 'Change how the top value shrinks after each pick.' },
    { name: 'Query count', text: 'Change k; the loop length is the only thing that depends on it.' },
  ],
  patterns: [
    { name: 'Greedy largest first', text: 'Always reduce the biggest pile, so a max-heap gives it directly.' },
    { name: 'Reinsert the result', text: 'The reduced pile goes back into the heap for later steps.' },
  ],
};
