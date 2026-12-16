// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps prefix sums of scores, and each range query is a binary search on the times plus one subtraction.

const SIMILAR = [
  { number: 303, title: 'Range Sum Query - Immutable', relation: 'similar_to', pattern: 'prefix sums answer range sums in constant time' },
  { number: 1845, title: 'Seat Reservation Manager', relation: 'similar_to', pattern: 'a design class with a fixed set of operations' },
];

const CODE = `from bisect import bisect_left, bisect_right

class ExamTracker:
    def __init__(self):
        self.times = []                  # increasing exam times
        self.prefix = [0]                # prefix[i]: total of the first i scores

    def record(self, time, score):
        self.times.append(time)
        self.prefix.append(self.prefix[-1] + score)

    def total(self, start, end):
        lo = bisect_left(self.times, start)
        hi = bisect_right(self.times, end)
        return self.prefix[hi] - self.prefix[lo]
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Prefix sums with a sorted time index',
  templateName: 'prefix-sum-time-index',
  title: 'Design exam scores tracker',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Range edges', text: 'Change bisect_left or bisect_right when a range end is exclusive.' },
    { name: 'Updates', text: 'Use a Fenwick tree instead when scores can change after they are recorded.' },
  ],
  patterns: [
    { name: 'Sorted input', text: 'Times arrive in order, so the prefix array stays in step with the index.' },
    { name: 'Two searches', text: 'Each query maps its range to two positions, then subtracts the prefix values.' },
  ],
};
