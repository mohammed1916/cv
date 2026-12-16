// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the earliest and latest reach: for each worker, find the first and last station it can use, then take the largest gap.

const SIMILAR = [
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'intervals sorted by one end' },
  { number: 1326, title: 'Minimum Number of Taps to Open to Water a Garden', relation: 'similar_to', pattern: 'each source covers a range' },
];

const CODE = `def largest_index_gap(earliest, latest, stations):
    assigned = sorted(i for i in range(len(earliest)) if earliest[i] <= latest[i])
    best = 0
    prev = -1
    for idx in assigned:
        best = max(best, idx - prev)
        prev = idx
    return best
`;

export const template = {
  category: 'Intervals',
  pattern: 'Earliest and latest reach',
  templateName: 'reach-interval-gap',
  title: 'Largest index gap between assigned workers',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Reach', text: 'Change how the first and last usable station is found.' },
    { name: 'Gap', text: 'Measure the gap in the unit the task uses.' },
    { name: 'Unassigned', text: 'Skip workers with no valid station.' },
  ],
  patterns: [
    { name: 'Two bounds', text: 'Each worker has an earliest and latest station.' },
    { name: 'Sorted assignments', text: 'Sorting the assigned positions gives the gaps directly.' },
    { name: 'Max gap', text: 'Keep the largest distance between neighbours.' },
  ],
};
