// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sorted sweep with a max-heap that keeps the k largest eligible values.

const SIMILAR = [
  { number: 1388, title: 'Pizza With 3n Slices', relation: 'similar_to', pattern: 'choose the largest values under a count limit with a heap' },
  { number: 2326, title: 'Spiral Matrix IV', relation: 'similar_to', pattern: 'process values in order and keep a running structure' },
];

const CODE = `import heapq

def max_sums_of_k(nums1, nums2, k):
    order = sorted(range(len(nums1)), key=lambda i: nums1[i])
    answer = [0] * len(nums1)
    heap = []                      # min-heap of the k largest nums2 values seen so far
    running = 0
    i = 0
    while i < len(order):
        j = i
        while j < len(order) and nums1[order[j]] == nums1[order[i]]:
            j += 1
        for t in range(i, j):
            answer[order[t]] = running
        for t in range(i, j):
            v = nums2[order[t]]
            heapq.heappush(heap, v)
            running += v
            if len(heap) > k:
                running -= heapq.heappop(heap)
        i = j
    return answer
`;

export const template = {
  category: 'Heap',
  pattern: 'Sorted sweep with a bounded heap',
  templateName: 'sorted-sweep-heap',
  title: 'Largest k-sum from smaller values',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count limit', text: 'Change k to take more or fewer values.' },
    { name: 'Strict rule', text: 'Change the group boundary when equal values should be included.' },
    { name: 'Output', text: 'Return the running sum for each index in the original order.' },
  ],
  patterns: [
    { name: 'Sort by key', text: 'Sorting by the first array lets each index see only the smaller values.' },
    { name: 'Bounded heap', text: 'A heap that keeps k items holds the best values at a small cost.' },
  ],
};
