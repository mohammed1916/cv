// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the max-heap simulation: keep the stones in a heap, pop the two heaviest, and push back any difference.

const SIMILAR = [
  { number: 1049, title: 'Last Stone Weight II', relation: 'variation_of', pattern: 'the same smashing rules, but the goal is the smallest possible final weight' },
  { number: 703, title: 'Kth Largest Element in a Stream', relation: 'similar_to', pattern: 'a min-heap of fixed size keeps the largest values available in logarithmic time' },
  { number: 973, title: 'K Closest Points to Origin', relation: 'similar_to', pattern: 'a heap ranks items by a key and removes the extreme one each round' },
];

const CODE = `import heapq


def last_stone_weight(stones):
    heap = [-weight for weight in stones]
    heapq.heapify(heap)
    while len(heap) > 1:
        heavier = -heapq.heappop(heap)
        lighter = -heapq.heappop(heap)
        if heavier != lighter:
            heapq.heappush(heap, -(heavier - lighter))
    return -heap[0] if heap else 0
`;

export const template = {
  category: 'Heap',
  pattern: 'Max-heap simulation of repeated extraction',
  templateName: 'max-heap-simulation',
  title: 'Last stone weight',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Combine rule', text: 'Change what happens to the two popped items (keep the sum, keep the product, or discard both) and the heap loop stays the same.' },
    { name: 'Stop condition', text: 'Stop after a fixed number of rounds or when a threshold is reached, and read the answer from the heap at that moment.' },
    { name: 'Min or max', text: 'Store negated values in Python heapq to get a max-heap, or store the raw values for a min-heap.' },
  ],
  patterns: [
    { name: 'Extract the extremes', text: 'Each round needs only the two largest values, so a heap gives them without sorting the whole collection again.' },
    { name: 'Reinsert the result', text: 'A combined value re-enters the heap, so later rounds see it alongside the untouched items.' },
    { name: 'Negate for max-heap', text: 'Python heapq is a min-heap, so negating each value turns the smallest popped item into the largest original weight.' },
  ],
};
