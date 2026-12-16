// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an offline sweep: sort queries and points together, and keep the best sum that qualifies.

const SIMILAR = [
  { number: 1851, title: 'Minimum Interval to Include Each Query', relation: 'similar_to', pattern: 'sort queries offline and sweep while keeping a useful structure' },
  { number: 315, title: 'Count of Smaller Numbers After Self', relation: 'similar_to', pattern: 'offline sweep with a Fenwick tree' },
];

const CODE = `def maximum_sum_queries(nums1, nums2, queries):
    result = []
    for x, y in queries:
        best = -1
        for a, b in zip(nums1, nums2):
            if a >= x and b >= y:
                best = max(best, a + b)
        result.append(best)
    return result
`;

export const template = {
  category: 'Sorting',
  pattern: 'Offline sweep with a stack',
  templateName: 'offline-sorted-sweep',
  title: 'Maximum sum queries',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query condition', text: 'Change the query filter; the sweep order follows that key.' },
    { name: 'Best structure', text: 'Use a Fenwick tree when the best value must be found under a second condition.' },
  ],
  patterns: [
    { name: 'Sort the queries', text: 'Processing queries in key order lets points be added once.' },
    { name: 'Drop dominated points', text: 'A point that is worse on both values never helps again.' },
  ],
};
