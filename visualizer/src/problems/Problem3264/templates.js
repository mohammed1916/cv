// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is repeated minimum selection: each step multiplies the current smallest value.

export const template = {
  category: 'Heap',
  pattern: 'Repeat the smallest-value operation',
  templateName: 'min-heap-multiply',
  title: 'Final array state after K multiplication operations',
  similarProblems: [
    { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'a heap keeps the current extreme values' },
    { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'repeatedly take the largest from a heap and update it' },
  ],
  code: `import heapq

def final_state(nums, k, multiplier):
    # each step picks the current minimum, earliest index on ties
    heap = [(v, i) for i, v in enumerate(nums)]
    heapq.heapify(heap)
    for _ in range(k):
        value, i = heapq.heappop(heap)
        nums[i] = value * multiplier
        heapq.heappush(heap, (nums[i], i))
    return nums
`,
  commonChanges: [
    { name: 'Extreme', text: 'Use a max-heap when the largest value is chosen each step.' },
    { name: 'Operation', text: 'Change the update line; the heap order stays the same.' },
  ],
  patterns: [
    { name: 'Heap of current values', text: 'Pop the extreme, update it, and push it back.' },
  ],
};
