// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the two lists and takes the largest pair sums with a heap.

const SIMILAR = [
  { number: 373, title: 'Find K Pairs with Smallest Sums', relation: 'similar_to', pattern: 'a heap of candidate pairs from two sorted lists' },
];

const CODE = `import heapq

def max_score_k_pairs(a, b, k):
    a = sorted(a, reverse=True)
    b = sorted(b, reverse=True)
    heap = [(-(a[0] + b[0]), 0, 0)]
    seen = {(0, 0)}
    total = 0
    for _ in range(k):
        neg, i, j = heapq.heappop(heap)
        total += -neg
        for ni, nj in ((i + 1, j), (i, j + 1)):
            if ni < len(a) and nj < len(b) and (ni, nj) not in seen:
                seen.add((ni, nj))
                heapq.heappush(heap, (-(a[ni] + b[nj]), ni, nj))
    return total
`;

export const template = {
  category: 'Heap',
  pattern: 'Best pairs from sorted lists',
  templateName: 'heap-best-pairs',
  title: 'Maximum score using exactly K pairs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair score', text: 'Change the pair value to the statement rule.' },
    { name: 'Distinct use', text: 'Track used indices if each value may be used only once.' },
  ],
  patterns: [
    { name: 'Sorted frontier', text: 'The largest unused pair always sits next to a pair already taken.' },
    { name: 'Heap of candidates', text: 'A heap yields the next best pair in logarithmic time.' },
  ],
};
