// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a prefix-sum sweep: for each value, total distances come from counts and sums on the left and right.

const SIMILAR = [
  { number: 2121, title: 'Intervals Between Identical Elements', relation: 'similar_to', pattern: 'sum distances to equal values with running totals' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'group positions by value with a dictionary' },
];

const CODE = `from collections import defaultdict

def sum_of_distances(nums):
    positions = defaultdict(list)
    for i, x in enumerate(nums):
        positions[x].append(i)
    result = [0] * len(nums)
    for idx in positions.values():
        total = sum(idx)
        left = 0
        for k, i in enumerate(idx):
            right = total - left - i
            # distance to earlier equal values, then to later ones
            result[i] = i * k - left + right - i * (len(idx) - k - 1)
            left += i
    return result
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Grouped running sums',
  templateName: 'grouped-prefix-distance',
  title: 'Sum of distances',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distance metric', text: 'Change the distance formula when positions are measured differently.' },
    { name: 'Grouping key', text: 'Group by a different key, such as a value range, when equal values are not required.' },
  ],
  patterns: [
    { name: 'Group then sweep', text: 'Handle each value group separately and use running sums inside it.' },
    { name: 'Split by side', text: 'Each position sums distances to earlier and later members separately.' },
  ],
};
