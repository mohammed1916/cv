// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the weighted interval DP: sort by end time, and for each meeting choose the best earlier meeting that ends in time.

const SIMILAR = [
  { number: 1235, title: 'Maximum Profit in Job Scheduling', relation: 'variation_of', pattern: 'weighted intervals with a binary search for the last compatible job' },
  { number: 646, title: 'Maximum Length of Pair Chain', relation: 'similar_to', pattern: 'sort by end and pick compatible intervals' },
];

const CODE = `import bisect

def max_earnings(meetings):
    order = sorted(meetings, key=lambda m: m[1])
    ends = [m[1] for m in order]
    best = [0] * (len(order) + 1)
    for i, (start, end, gain) in enumerate(order, start=1):
        j = bisect.bisect_right(ends, start, 0, i - 1)
        best[i] = max(best[i - 1], best[j] + gain)
    return best[-1]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Weighted intervals by end time',
  templateName: 'weighted-interval-dp',
  title: 'Maximize meeting earnings with idle gaps',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gap cost', text: 'Subtract the cost of an idle gap before taking the next meeting.' },
    { name: 'Compatibility', text: 'Change the test that two meetings can both be taken.' },
    { name: 'Gain', text: 'Change how each meeting contributes.' },
  ],
  patterns: [
    { name: 'Sort by end', text: 'Sorting by end time makes the choice a prefix problem.' },
    { name: 'Last compatible', text: 'Binary search finds the last meeting that ends before the start.' },
    { name: 'Take or skip', text: 'Each meeting is either taken with the best earlier value or skipped.' },
  ],
};
