// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an interval union: merge the ranges and count the integers they cover.

const SIMILAR = [
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort intervals and merge overlaps' },
  { number: 1893, title: 'Check if All the Integers in a Range Are Covered', relation: 'similar_to', pattern: 'cover integers using a set of ranges' },
];

const CODE = `def number_of_points(nums):
    covered = set()
    for start, end in nums:
        covered.update(range(start, end + 1))   # every integer inside a car interval
    return len(covered)
`;

export const template = {
  category: 'Intervals',
  pattern: 'Union of intervals',
  templateName: 'interval-union-count',
  title: 'Points that intersect with cars',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Interval rule', text: 'Change whether ends are included.' },
    { name: 'Range size', text: 'Switch to merging intervals when the coordinates are large.' },
  ],
  patterns: [
    { name: 'Collect points', text: 'Every integer covered by some interval counts once.' },
    { name: 'Merge when large', text: 'Sort and merge intervals instead of listing points for big ranges.' },
  ],
};
