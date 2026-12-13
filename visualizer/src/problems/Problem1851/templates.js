// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the offline sweep: sort intervals and queries together, then keep a min-heap of the intervals that cover the current query.

const SIMILAR = [
  { number: 435, title: 'Non-overlapping Intervals', relation: 'variation_of', pattern: 'sort intervals by start and keep a running choice while scanning' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort by start, then compare each interval with the last one kept' },
  { number: 253, title: 'Meeting Rooms II', relation: 'similar_to', pattern: 'sweep events in time order and track how many active items remain' },
];

const CODE = `import heapq

def min_interval(intervals, queries):
    order = sorted(intervals)
    by_query = sorted(range(len(queries)), key=lambda i: queries[i])
    answer = [-1] * len(queries)
    heap = []  # (length, right end) of intervals that start at or before the query
    j = 0
    for q_index in by_query:
        point = queries[q_index]
        while j < len(order) and order[j][0] <= point:
            left, right = order[j]
            heapq.heappush(heap, (right - left + 1, right))
            j += 1
        while heap and heap[0][1] < point:
            heapq.heappop(heap)
        if heap:
            answer[q_index] = heap[0][0]
    return answer
`;

export const template = {
  category: 'Sorting',
  pattern: 'Offline sweep with a min-heap of active intervals',
  templateName: 'offline-sweep-min-heap',
  title: 'Minimum interval to include each query',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Answer measure', text: 'Change how an interval is scored (length, weight, cost); the heap key changes and the sweep stays the same.' },
    { name: 'Closed or open ends', text: 'Adjust the comparisons on the right end and the left end when an endpoint is excluded rather than included.' },
    { name: 'No covering interval', text: 'Keep the sentinel value for queries that have an empty heap after expired intervals are removed.' },
  ],
  patterns: [
    { name: 'Sort the queries too', text: 'Processing queries in increasing order lets each interval be added once and removed once instead of being rescanned.' },
    { name: 'Lazy expiry', text: 'Intervals whose right end is before the current point stay in the heap until they reach the top, then are discarded.' },
    { name: 'Heap top is the best', text: 'The min-heap keyed by length gives the shortest active interval in logarithmic time per update.' },
  ],
};
