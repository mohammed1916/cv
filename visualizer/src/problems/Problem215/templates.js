// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bounded min-heap method: keep only the k largest values seen so far, so the heap root is the answer.

const SIMILAR = [
  { number: 703, title: 'Kth Largest Element in a Stream', relation: 'variation_of', pattern: 'the same size-k min-heap, but values arrive one at a time and the answer is queried after each' },
  { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'keep a heap of only k candidates while scanning, instead of sorting everything' },
  { number: 973, title: 'K Closest Points to Origin', relation: 'similar_to', pattern: 'a size-k heap keyed by distance keeps the k best items without a full sort' },
];

const CODE = `import heapq

def find_kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]
`;

export const template = {
  category: 'Heap',
  pattern: 'Bounded min-heap of size k',
  templateName: 'bounded-min-heap',
  title: 'Kth largest element in an array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Largest or smallest', text: 'For the kth smallest, keep a max-heap of size k by negating values; the root is then the answer.' },
    { name: 'Keyed items', text: 'Push (key, item) pairs or a computed score so the heap orders items by a rule such as distance or frequency.' },
    { name: 'Streamed input', text: 'Keep the same heap across calls and push each new value; the root still gives the kth largest after every addition.' },
  ],
  patterns: [
    { name: 'Hold only k candidates', text: 'The heap never grows past k, so memory stays proportional to k and the root is the weakest candidate kept.' },
    { name: 'Evict the weakest', text: 'When a value exceeds k items, the smallest one is removed, because it cannot be among the k largest.' },
    { name: 'Root as the threshold', text: 'The root holds the boundary value; reading it in constant time gives the answer at the end of the scan.' },
  ],
};
