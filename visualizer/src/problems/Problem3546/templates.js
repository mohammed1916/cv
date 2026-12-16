// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a prefix-sum check: find a straight cut where the two sides have equal sums.

const SIMILAR = [
  { number: 724, title: 'Find Pivot Index', relation: 'similar_to', pattern: 'a running sum checked against the total' },
  { number: 1248, title: 'Split Array into Two Equal Sums', relation: 'similar_to', pattern: 'split the array where the running sum is half the total' },
];

const CODE = `def can_cut_equal(grid):
    rows = len(grid)
    cols = len(grid[0])
    total = sum(sum(r) for r in grid)
    if total % 2:
        return False
    half = total // 2
    row_sum = 0
    for r in range(rows - 1):
        row_sum += sum(grid[r])
        if row_sum == half:
            return True
    col_sum = 0
    for c in range(cols - 1):
        col_sum += sum(grid[r][c] for r in range(rows))
        if col_sum == half:
            return True
    return False
`;

export const template = {
  category: 'Prefix Sum',
  pattern: 'Straight cut at half the total',
  templateName: 'half-total-cut',
  title: 'Check for an equal-sum straight cut',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cut count', text: 'Test more cut positions when the cut rule allows several.' },
    { name: 'Discount', text: 'Change the check when one cell may be removed or changed.' },
    { name: 'Odd total', text: 'Return false early when the total cannot split evenly.' },
  ],
  patterns: [
    { name: 'Half the total', text: 'Each side must sum to half the total for an equal split.' },
    { name: 'Running sums', text: 'Row and column sums are accumulated in one pass each.' },
  ],
};
