// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-heap method: a max-heap holds the lower half, a min-heap holds the upper half,
// and the sizes are rebalanced after every insert so the median sits at one or both heap tops.

const SIMILAR = [
  { number: 480, title: 'Sliding Window Median', relation: 'variation_of', pattern: 'the same two-heap split, but values also leave the window and must be removed' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'a size-limited heap keeps only the values on one side of a rank boundary' },
  { number: 703, title: 'Kth Largest Element in a Stream', relation: 'similar_to', pattern: 'values arrive one at a time and a heap answers the rank query after each insert' },
];

const CODE = `import heapq

class MedianFinder:
    def __init__(self):
        self.small = []  # max-heap of the lower half, stored as negatives
        self.large = []  # min-heap of the upper half

    def addNum(self, num):
        heapq.heappush(self.small, -num)
        # Keep every lower value at or below every upper value.
        if self.small and self.large and -self.small[0] > self.large[0]:
            heapq.heappush(self.large, -heapq.heappop(self.small))
        # Keep the sizes within one of each other, with small allowed the extra value.
        if len(self.small) > len(self.large) + 1:
            heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self):
        if len(self.small) == len(self.large):
            return (-self.small[0] + self.large[0]) / 2
        return float(-self.small[0])
`;

export const template = {
  category: 'Heap',
  pattern: 'Two heaps split the stream at the median',
  templateName: 'two-heaps-median-stream',
  title: 'Find median from data stream',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window removal', text: 'When values also leave a window, use lazy deletion: mark the value to remove and discard it only when it reaches a heap top.' },
    { name: 'Rank query', text: 'Change the rank target (k-th largest, a quantile) and move the boundary between the two heaps to match that rank.' },
    { name: 'Value range', text: 'When the values are large or the stream is long, keep the same two heaps and check that the stored values fit the chosen numeric type.' },
  ],
  patterns: [
    { name: 'Split at the middle', text: 'The lower heap holds the smaller half and the upper heap holds the larger half, so the median is always at a heap top or between them.' },
    { name: 'Rebalance after each insert', text: 'Each insert is followed by at most a constant number of moves that restore the order and size rules.' },
    { name: 'Negate for a max-heap', text: 'Python has only a min-heap, so the lower half stores negated values and its top is the largest lower value.' },
  ],
};
