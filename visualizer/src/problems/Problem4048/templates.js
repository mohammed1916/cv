// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the occurrence-gap check: a value qualifies when its positions are spaced by the same step.

const SIMILAR = [
  { number: 1207, title: 'Unique Number of Occurrences', relation: 'similar_to', pattern: 'count occurrences of each value' },
  { number: 1748, title: 'Sum of Unique Elements', relation: 'similar_to', pattern: 'count values with a property' },
];

const CODE = `from collections import defaultdict

def count_equally_spaced(nums):
    positions = defaultdict(list)
    for i, x in enumerate(nums):
        positions[x].append(i)
    count = 0
    for value, pos in positions.items():
        gaps = {b - a for a, b in zip(pos, pos[1:])}
        if len(gaps) <= 1:
            count += 1
    return count
`;

export const template = {
  category: 'Hashing',
  pattern: 'Positions with equal gaps',
  templateName: 'equal-gap-positions',
  title: 'Count values with equally spaced occurrences I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gap test', text: 'Change the test on consecutive gaps.' },
    { name: 'Occurrence count', text: 'Require a minimum number of occurrences before testing.' },
    { name: 'Output', text: 'Return the values instead of the count when the task asks for them.' },
  ],
  patterns: [
    { name: 'Positions per value', text: 'Group the indices of each value first.' },
    { name: 'Consecutive gaps', text: 'Check the differences between neighbouring positions.' },
    { name: 'Set of gaps', text: 'A set of gaps has size one exactly when all gaps match.' },
  ],
};
