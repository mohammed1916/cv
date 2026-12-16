// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy pick: repeatedly take the largest value and multiply its score contribution by the number of uses.

const SIMILAR = [
  { number: 2530, title: 'Maximal Score After Applying K Operations', relation: 'similar_to', pattern: 'pick the largest value each step with a max-heap' },
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'repeatedly pop the largest value' },
];

const CODE = `import heapq

MOD = 10**9 + 7

def maximumScore(nums, k):
    heap = [-x for x in nums]
    heapq.heapify(heap)
    score = 1
    for _ in range(k):
        top = -heapq.heappop(heap)
        score = score * top % MOD
        heapq.heappush(heap, -((top + 2) // 3))
    return score
`;

export const template = {
  category: 'Heap',
  pattern: 'Max-heap greedy product',
  templateName: 'max-heap-product',
  title: 'Apply operations to maximize score',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score rule', text: 'Change how each pick contributes, such as a sum instead of a product.' },
    { name: 'Modulus', text: 'Change the modulus when the required prime changes.' },
  ],
  patterns: [
    { name: 'Greedy largest', text: 'Each step takes the best value currently available.' },
    { name: 'Reinsert the reduced', text: 'The reduced value goes back into the heap.' },
  ],
};
