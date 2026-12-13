// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-pass sorted-interval sweep: keep intervals that finish before the
// new one, absorb intervals that overlap it, and append the rest once the new one is placed.

const SIMILAR = [
  { number: 56, title: 'Merge Intervals', relation: 'variation_of', pattern: 'sort by start, then extend the current span while the next interval overlaps it' },
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort intervals and compare each one with the last kept end to decide overlaps' },
  { number: 986, title: 'Interval List Intersections', relation: 'similar_to', pattern: 'two sorted interval lists are walked together, comparing the current pair and advancing the one that ends first' },
];

const CODE = `def insert(intervals, new_interval):
    new_start, new_end = new_interval
    result = []
    for i, (start, end) in enumerate(intervals):
        if new_end < start:
            result.append([new_start, new_end])
            return result + [list(pair) for pair in intervals[i:]]
        elif end < new_start:
            result.append([start, end])
        else:
            new_start = min(new_start, start)
            new_end = max(new_end, end)
    result.append([new_start, new_end])
    return result
`;

export const template = {
  category: 'Intervals',
  pattern: 'Sorted interval sweep with early exit',
  templateName: 'sorted-interval-insert',
  title: 'Insert interval',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Overlap rule', text: 'Change when two intervals count as overlapping, such as treating touching endpoints as separate, and only the two comparisons in the loop change.' },
    { name: 'Return form', text: 'Return the merged list, the number of merges, or only the affected intervals; the sweep stays the same and the output step changes.' },
    { name: 'Several insertions', text: 'For many new intervals, sort them first or apply the same sweep repeatedly, keeping the list sorted and disjoint after each insert.' },
  ],
  patterns: [
    { name: 'Classify before merging', text: 'Each existing interval is either entirely before, entirely after, or overlapping the new one, and the three cases are handled separately.' },
    { name: 'Early exit on sorted input', text: 'Once an interval starts after the new one ends, every later interval also lies after it, so the untouched suffix can be appended directly.' },
    { name: 'Widen the new interval', text: 'Overlaps are absorbed by taking the smaller start and larger end, so one interval replaces every interval it touches.' },
  ],
};
