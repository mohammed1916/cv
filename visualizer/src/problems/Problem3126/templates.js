// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the interval merge: sort the busy intervals and add up the time when at least one server is working.

const SIMILAR = [
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort intervals and merge overlaps' },
];

const CODE = `def utilization_time(intervals):
    events = sorted(intervals)
    total = 0
    cur_start, cur_end = None, None
    for start, end in events:
        if cur_end is None or start > cur_end:
            if cur_end is not None:
                total += cur_end - cur_start
            cur_start, cur_end = start, end
        else:
            cur_end = max(cur_end, end)
    if cur_end is not None:
        total += cur_end - cur_start
    return total
`;

export const template = {
  category: 'Intervals',
  pattern: 'Merge busy intervals',
  templateName: 'merge-busy-intervals',
  title: 'Server utilization time',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Overlap rule', text: 'Change the merge test when touching intervals should not merge.' },
    { name: 'Weight', text: 'Weight each merged interval when the measure is not plain time.' },
  ],
  patterns: [
    { name: 'Sort by start', text: 'Sorting makes each overlap a neighbour check.' },
    { name: 'Merge then sum', text: 'Sum lengths only after overlaps are merged.' },
  ],
};
