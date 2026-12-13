// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sort-then-sweep method: order the intervals by start, then keep one open block
// and extend its end while the next interval starts at or before that end.

const SIMILAR = [
  { number: 57, title: 'Insert Interval', relation: 'variation_of', pattern: 'the list is already sorted, so the new interval is merged into the right place in one sweep' },
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort by end or start, then count the intervals that overlap the previous kept one' },
  { number: 252, title: 'Meeting Rooms', relation: 'similar_to', pattern: 'sort by start, then check that each start is at or after the previous end' },
];

const CODE = `def merge(intervals):
    ordered = sorted(intervals, key=lambda pair: pair[0])
    merged = []
    for start, end in ordered:
        if not merged or merged[-1][1] < start:
            merged.append([start, end])
        else:
            merged[-1][1] = max(merged[-1][1], end)
    return merged
`;

export const template = {
  category: 'Intervals',
  pattern: 'Sort by start, then sweep and extend the open block',
  templateName: 'sort-and-sweep-intervals',
  title: 'Merge intervals',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Touching rule', text: 'If touching intervals must stay apart, change the test from less-than-or-equal to strictly less-than on the boundary point.' },
    { name: 'Sort key', text: 'Sorting by end instead of start suits greedy selection problems, where the sweep keeps the earliest finishing interval.' },
    { name: 'Output form', text: 'Return the count of blocks, the total covered length, or the gaps between blocks; the sweep stays the same and only the recorded value changes.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'After sorting by start, any interval that can overlap the open block is the next one, so one pass is enough.' },
    { name: 'Compare with the open block only', text: 'Earlier blocks already end before the current start, so only the last block needs checking.' },
    { name: 'Extend with the larger end', text: 'Taking the maximum of the two ends handles an interval that is fully contained in the open block.' },
  ],
};
