// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort intervals and merge them' },
    { number: 253, title: 'Meeting Rooms II', relation: 'similar_to', pattern: 'pair start and end times' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Open sessions', text: 'Decide whether a server still running at the end counts as busy.' },
    { name: 'Round up', text: 'Round partial days up instead of down.' },
  ],
  patterns: [
    { name: 'Pair events', text: 'Match each start with the next stop for the same server.' },
    { name: 'Add durations', text: 'Sum the busy seconds and convert to whole days.' },
  ],
};
