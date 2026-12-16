// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// No close LeetCode match exists for the column-width step, so these are two general patterns.

const CODE = `def column_widths(grid):
    cols = max(len(row) for row in grid)
    widths = [0] * cols
    for row in grid:
        for c, value in enumerate(row):
            widths[c] = max(widths[c], len(str(value)))   # the longest text in the column
    return widths
`;

const SIMILAR = [
  { number: 1380, title: 'Lucky Numbers in a Matrix', relation: 'general_pattern', pattern: 'column summary taken across all rows' },
  { number: 2482, title: 'Difference Between Ones and Zeros in Row and Column', relation: 'general_pattern', pattern: 'column tallies built in one scan' },
];

export const template = {
  category: 'Arrays',
  pattern: 'Maximum per column',
  templateName: 'column-maximum-widths',
  title: 'Width of each column from its longest entry',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Measure', text: 'Measure numbers by their digits or by a formatted string, as the output requires.' },
    { name: 'Ragged rows', text: 'Size the answer from the longest row, as above.' },
    { name: 'Minimum width', text: 'Start each column at a floor value instead of zero.' },
  ],
  patterns: [
    { name: 'Column index is the key', text: 'Each column keeps one running value, indexed by position.' },
    { name: 'Max as a running value', text: 'The largest so far is updated as each cell is read.' },
    { name: 'One pass', text: 'Every cell is read once.' },
  ],
};
