// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the earliest-end greedy: sort by end, keep each interval that starts at or after the last kept end, and count the rest.

const SIMILAR = [
  { number: 452, title: 'Minimum Number of Arrows to Burst Balloons', relation: 'variation_of', pattern: 'the same earliest-end greedy, but touching intervals share one arrow, so the count of groups is the answer' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort by start, then extend or close the current group when an interval overlaps it' },
  { number: 646, title: 'Maximum Length of Pair Chain', relation: 'similar_to', pattern: 'sort pairs by second value and keep each pair whose first value is past the last kept second value' },
];

const CODE = `def erase_overlap_intervals(intervals):
    intervals.sort(key=lambda pair: pair[1])
    kept_end = float('-inf')
    removed = 0
    for start, end in intervals:
        if start >= kept_end:
            kept_end = end
        else:
            removed += 1
    return removed
`;

export const template = {
  category: 'Greedy',
  pattern: 'Earliest end first, keep non-overlapping',
  templateName: 'earliest-end-greedy',
  title: 'Non-overlapping intervals',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count or select', text: 'Return the number removed, or the kept intervals themselves; the sort by end and the kept-end check stay the same and only the output changes.' },
    { name: 'Touching rule', text: 'If touching endpoints count as overlap, switch the test from start >= kept end to start > kept end; the rest of the loop is unchanged.' },
    { name: 'Minimum points or groups', text: 'Track one shared point at the kept end instead of keeping intervals, and start a new group whenever an interval begins after that point.' },
  ],
  patterns: [
    { name: 'Finish early to leave room', text: 'Sorting by end time means each kept interval blocks as little of the timeline as possible, so later choices have the most room.' },
    { name: 'One boundary to compare', text: 'Only the end of the last kept interval matters, because intervals are processed in end order and nothing kept can end later.' },
    { name: 'Removal is the complement of keeping', text: 'Every interval is either kept or removed, so counting removals is the same as subtracting the kept count from the total.' },
  ],
};
