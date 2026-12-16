// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the mirrored-pair count: each mirrored cell pair must match, so count mismatches and pair them up.

export const template = {
  category: 'Greedy',
  pattern: 'Count mismatches in mirrored pairs',
  templateName: 'mirror-mismatch-count',
  title: 'Minimum flips to make binary grid palindromic',
  similarProblems: [
    { number: 832, title: 'Flipping an Image', relation: 'similar_to', pattern: 'flip and mirror a row, then compare cells' },
    { number: 1248, title: 'Count Number of Nice Subarrays', relation: 'similar_to', pattern: 'count matching positions with a running total' },
  ],
  code: `def min_flips(grid):
    rows, cols = len(grid), len(grid[0])
    mismatch_rows = 0
    for r in range(rows):
        for c in range(cols // 2):
            # mirrored pairs across the middle column must match
            if grid[r][c] != grid[r][cols - 1 - c]:
                mismatch_rows += 1
    return mismatch_rows
`,
  commonChanges: [
    { name: 'Axis', text: 'For a palindrome across rows, mirror the row index instead of the column.' },
    { name: 'Pairing', text: 'If both directions are required, count mismatches in both mirror axes.' },
  ],
  patterns: [
    { name: 'Mirror pairs', text: 'Each mismatched pair costs one flip, so count the pairs rather than the cells.' },
  ],
};
