// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Hand out numbers from a counter, and let added-back numbers jump the queue through a min heap.

const SIMILAR = [
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'heap for repeated smallest or largest' },
  { number: 703, title: 'Kth Largest Element in a Stream', relation: 'similar_to', pattern: 'heap for a stream of values' },
  { number: 295, title: 'Find Median from Data Stream', relation: 'similar_to', pattern: 'two heaps for streamed values' },
];

const CODE = `next_value = 1          # the infinite set is 1, 2, 3, ... and this is its counter
returned = []           # min heap of values added back
def pop_smallest():
    if returned and returned[0] < next_value:
        return heappop(returned)
    global next_value
    next_value += 1
    return next_value - 1
`;

export const template = {
  category: 'Math',
  pattern: 'Counter plus a min heap of returned values',
  templateName: 'counter-min-heap',
  title: 'Smallest Number in Infinite Set',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Add back', text: 'Adding a value already present is ignored.' },
    { name: 'Heap size', text: 'The heap only holds values below the counter.' },
    { name: 'Range', text: 'The set starts at one and never ends.' },
  ],
  patterns: [
    { name: 'Counter plus heap', text: 'A counter covers the untouched range; a heap covers the returned ones.' },
    { name: 'Duplicate guard', text: 'A seen check stops a value from entering twice.' },
    { name: 'Smallest wins', text: 'The heap top is always below the counter.' },
  ],
};
