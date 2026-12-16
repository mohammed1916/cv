// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted sweep: sort the intervals and output the gaps inside the free range.

const SIMILAR = [
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort by start and merge overlaps' },
  { number: 57, title: 'Insert Interval', relation: 'similar_to', pattern: 'walk sorted intervals and emit the gaps' },
];

const CODE = `def filter_occupied_intervals(occupied, free_start, free_end):
    ordered = sorted(occupied)
    gaps = []
    cursor = free_start
    for start, end in ordered:
        if start > cursor:
            gaps.append([cursor, min(start, free_end)])
        cursor = max(cursor, end)
        if cursor >= free_end:
            break
    if cursor < free_end:
        gaps.append([cursor, free_end])
    return gaps
`;

export const template = {
  category: 'Intervals',
  pattern: 'Sorted sweep for gaps',
  templateName: 'interval-gap-sweep',
  title: 'Filter occupied intervals',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Output', text: 'Return the occupied parts instead of the free parts when the task asks for them.' },
    { name: 'Bounds', text: 'Clip the intervals to the free range before the sweep.' },
    { name: 'Touching ends', text: 'Decide whether touching intervals leave a gap.' },
  ],
  patterns: [
    { name: 'Sort by start', text: 'Sorted starts let a single sweep cover the range.' },
    { name: 'Cursor', text: 'A cursor holds the first point not yet covered.' },
    { name: 'Clip', text: 'Keep gaps inside the free range only.' },
  ],
};
