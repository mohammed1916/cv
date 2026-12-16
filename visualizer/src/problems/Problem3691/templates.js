// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the k largest subarray values, using the max and min value of each subarray and a greedy heap.

const SIMILAR = [
  { number: 1686, title: 'Stone Game VI', relation: 'similar_to', pattern: 'greedy choice by a combined score, taken in order' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'a heap keeps only the best k values' },
];

const CODE = `import heapq

def max_total_subarray_value(nums, k):
    n = len(nums)
    heap = []                            # the best k subarray values seen so far
    for i in range(n):
        lo = hi = nums[i]
        for j in range(i, n):
            lo = min(lo, nums[j])
            hi = max(hi, nums[j])
            value = hi - lo              # subarray value: max minus min
            if len(heap) < k:
                heapq.heappush(heap, value)
            elif value > heap[0]:
                heapq.heapreplace(heap, value)
    return sum(heap)
`;

export const template = {
  category: 'Heap',
  pattern: 'Top-k values with a heap',
  templateName: 'top-k-value-heap',
  title: 'Maximum total subarray value II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count', text: 'Change k when the number of picks differs.' },
    { name: 'Overlap rule', text: 'Add a check on chosen ranges only if a statement forbids overlapping picks.' },
  ],
  patterns: [
    { name: 'Keep the best k', text: 'A size-k heap keeps only the values that can still be in the top k.' },
    { name: 'Replace the weakest', text: 'A larger value replaces the smallest kept value in one step.' },
  ],
};
