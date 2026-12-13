// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sort-then-scan method: order the intervals by start, then check each interval against the one before it.

const SIMILAR = [
  { number: 253, title: 'Meeting Rooms II', relation: 'variation_of', pattern: 'the same intervals, but count how many overlap at once instead of asking whether any overlap' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort by start, then compare each interval with the last one kept' },
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort by end or start, then count the intervals that must be dropped to remove overlaps' },
];

const CODE = `def can_attend_meetings(intervals):
    intervals.sort(key=lambda interval: interval[0])
    for index in range(1, len(intervals)):
        previous, current = intervals[index - 1], intervals[index]
        if current[0] < previous[1]:
            return False
    return True
`;

export const template = {
  category: 'Intervals',
  pattern: 'Sort by start, then scan neighbours',
  templateName: 'sort-and-scan-neighbours',
  title: 'Meeting rooms',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Overlap rule', text: 'Change what counts as a clash: touching endpoints may be allowed (strict comparison) or may count as overlap (inclusive comparison), and only the comparison changes.' },
    { name: 'Return value', text: 'Return a count, the merged intervals, or the minimum rooms needed; the sort stays and the scan keeps the same structure while the stored state changes.' },
    { name: 'Sort key', text: 'Sort by end instead of start when the question is about finishing early; the neighbour check is then reversed to match.' },
  ],
  patterns: [
    { name: 'Sort first', text: 'After sorting by start, any overlap must involve two neighbours, so one pass over adjacent pairs is enough.' },
    { name: 'Compare with the previous end', text: 'An interval conflicts with the earlier one exactly when it starts before the earlier interval ends.' },
    { name: 'Stop at the first conflict', text: 'One clash already decides the answer, so the scan can return as soon as it finds one.' },
  ],
};
