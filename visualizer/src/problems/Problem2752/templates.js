// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a streak scan: sort the days, count consecutive runs per customer, and keep the longest.

const SIMILAR = [
  { number: 128, title: 'Longest Consecutive Sequence', relation: 'similar_to', pattern: 'count the longest run of consecutive values' },
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'detect runs of consecutive values in a sorted list' },
];

const CODE = `from collections import defaultdict

def longest_streaks(transactions):
    days = defaultdict(set)
    for customer, day in transactions:
        days[customer].add(day)
    best = {}
    for customer, ds in days.items():
        longest = run = 0
        prev = None
        for d in sorted(ds):
            run = run + 1 if prev is not None and d == prev + 1 else 1
            longest = max(longest, run)
            prev = d
        best[customer] = longest
    return best
`;

export const template = {
  category: 'Database',
  pattern: 'Consecutive run per group',
  templateName: 'group-consecutive-runs',
  title: 'Customers with maximum consecutive transaction days',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gap size', text: 'Allow a gap of more than one day when the rule permits it.' },
    { name: 'Output', text: 'Return only the customers with the maximum streak.' },
  ],
  patterns: [
    { name: 'Group by key', text: 'Handle each customer separately.' },
    { name: 'Dedupe then scan', text: 'Remove duplicate days before counting runs.' },
  ],
};
