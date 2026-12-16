// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy heap method: repeatedly take the largest available gain and push its follow-up.

const SIMILAR = [
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'repeatedly take the largest from a max heap' },
  { number: 502, title: 'IPO', relation: 'similar_to', pattern: 'take the best available option with a heap' },
];

const CODE = `import heapq

def max_total_value(values, m):
    heap = [-v for v in values]
    heapq.heapify(heap)
    total = 0
    for _ in range(m):
        if not heap:
            break
        best = -heapq.heappop(heap)
        total += best
        if best > 0:
            heapq.heappush(heap, -(best - 1))
    return total
`;

export const template = {
  category: 'Heaps',
  pattern: 'Greedy with a max heap',
  templateName: 'max-heap-greedy',
  title: 'Maximum total value',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gain update', text: 'Change how a value changes after it is picked.' },
    { name: 'Limit', text: 'Change the number of selections allowed.' },
    { name: 'Stop', text: 'Stop when the best available gain is not positive.' },
  ],
  patterns: [
    { name: 'Max heap', text: 'Python stores a min heap, so negate values to get the largest first.' },
    { name: 'Take best', text: 'Each step takes the largest available gain.' },
    { name: 'Reinsert', text: 'A changed value goes back into the heap for later picks.' },
  ],
};
