// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template picks the most common value as the target, since the cost is the number of cells that differ.

const SIMILAR = [
  { number: 462, title: 'Minimum Moves to Equal Array Elements II', relation: 'similar_to', pattern: 'move every value to one shared target and sum the distances' },
];

const CODE = `from collections import Counter

def min_ops_equal_grid(grid):
    cells = [v for row in grid for v in row]
    target = Counter(cells).most_common(1)[0][0]
    return sum(1 for v in cells if v != target)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Common value as target',
  templateName: 'common-value-target',
  title: 'Minimum operations to make all grid elements equal',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'If an operation changes a range, count ranges instead of single cells.' },
    { name: 'Target', text: 'Use the median of the values when the cost is an absolute distance.' },
  ],
  patterns: [
    { name: 'Frequency target', text: 'With unit changes, the most common value needs the fewest changes.' },
    { name: 'Count mismatches', text: 'Each cell that differs from the target costs one operation.' },
  ],
};
