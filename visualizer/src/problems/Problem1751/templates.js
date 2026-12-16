// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is weighted interval scheduling with a limit on the number of picked events.

const SIMILAR = [
  { number: 1235, title: 'Maximum Profit in Job Scheduling', relation: 'variation_of', pattern: 'sort by end, binary search for the last compatible job' },
  { number: 646, title: 'Maximum Length of Pair Chain', relation: 'similar_to', pattern: 'pick compatible intervals greedily by end' },
];

const CODE = `from bisect import bisect_right

def max_value(events, k):
    events = sorted(events, key=lambda e: e[1])
    ends = [e[1] for e in events]
    n = len(events)
    # dp[j][i] = best value using at most j events among the first i sorted events
    prev = [0] * (n + 1)
    for _ in range(k):
        cur = [0] * (n + 1)
        for i in range(1, n + 1):
            start, end, value = events[i - 1]
            p = bisect_right(ends, start - 1, 0, i - 1)   # events that end before this one starts
            cur[i] = max(cur[i - 1], prev[p] + value)
        prev = cur
    return prev[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Weighted intervals with a pick limit',
  templateName: 'interval-dp-limit',
  title: 'Maximum value of events with a limit on attendance',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pick limit', text: 'The outer loop runs once per allowed pick.' },
    { name: 'Inclusive end', text: 'Use end minus one or end, depending on whether touching intervals overlap.' },
    { name: 'Value type', text: 'Switch the value to a weight or a profit where the statement uses one.' },
  ],
  patterns: [
    { name: 'Sort by end', text: 'Sorted ends let each event point to a prefix of compatible events.' },
    { name: 'Binary search for the predecessor', text: 'One search finds the last event that finishes before this one starts.' },
    { name: 'Layer per pick', text: 'Each layer adds one more event to the best solution so far.' },
  ],
};
