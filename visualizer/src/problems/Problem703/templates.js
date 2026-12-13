// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bounded min-heap method: keep only the k largest values seen so far, and the heap root is the answer.

const SIMILAR = [
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'variation_of', pattern: 'the same bounded min-heap, but over one fixed array instead of a stream' },
  { number: 295, title: 'Find Median from Data Stream', relation: 'similar_to', pattern: 'two heaps split the stream so a query reads the middle values directly' },
  { number: 373, title: 'Find K Pairs with Smallest Sums', relation: 'similar_to', pattern: 'a heap of size k holds only the current best candidates' },
];

const CODE = `import heapq

class KthLargest:
    def __init__(self, k, nums):
        self.k = k
        self.heap = []
        for value in nums:
            self.add(value)

    def add(self, value):
        if len(self.heap) < self.k:
            heapq.heappush(self.heap, value)
        elif value > self.heap[0]:
            heapq.heapreplace(self.heap, value)
        return self.heap[0]

def kth_largest_stream(k, nums, adds):
    stream = KthLargest(k, nums)
    return [stream.add(value) for value in adds]
`;

export const template = {
  category: 'Heap',
  pattern: 'Bounded min-heap of the k largest',
  templateName: 'bounded-min-heap',
  title: 'Kth largest element in a stream',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Kth smallest', text: 'Flip the comparison and keep a bounded max-heap of the k smallest values; the root is then the answer.' },
    { name: 'Query type', text: 'Keep the same heap and change only what is returned, such as the k-th value, the top k as a list, or the sum of the top k.' },
    { name: 'Removals', text: 'When values can leave the stream, track deletions with a second counter heap so the root is only trusted when its count is positive.' },
  ],
  patterns: [
    { name: 'Keep only what can matter', text: 'Values below the current k-th largest can never change the answer, so the heap never needs to store more than k values.' },
    { name: 'Root is the boundary', text: 'In a min-heap the smallest kept value sits at the root, so the k-th largest is read in constant time after each update.' },
    { name: 'Replace instead of sort', text: 'A single replace-root operation keeps the heap valid, so each new value costs logarithmic time in k rather than a full re-sort.' },
  ],
};
