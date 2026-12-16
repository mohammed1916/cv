// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted-endpoint count: sort the endpoints and count overlapping pairs with a sweep.

const SIMILAR = [
  { number: 986, title: 'Interval List Intersections', relation: 'similar_to', pattern: 'two sorted lists of intervals and their overlaps' },
  { number: 2580, title: 'Count Ways to Group Overlapping Ranges', relation: 'similar_to', pattern: 'overlap counts from sorted endpoints' },
];

const CODE = `def count_intersecting_pairs(intervals):
    n = len(intervals)
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            a, b = intervals[i], intervals[j]
            if max(a[0], b[0]) <= min(a[1], b[1]):
                count += 1
    return count
`;

export const template = {
  category: 'Intervals',
  pattern: 'Count overlapping pairs',
  templateName: 'interval-pair-overlap',
  title: 'Number of intersecting interval pairs I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Touching', text: 'Use a strict comparison when touching endpoints do not count.' },
    { name: 'Large input', text: 'Use a sweep over sorted endpoints when there are many intervals.' },
    { name: 'Output', text: 'Return the pairs instead of the count when the task asks for them.' },
  ],
  patterns: [
    { name: 'Pair check', text: 'Two intervals intersect when each starts before the other ends.' },
    { name: 'Sorted sweep', text: 'Sorting the endpoints gives the pairs in order.' },
    { name: 'Count pairs', text: 'Count each intersecting pair once.' },
  ],
};
