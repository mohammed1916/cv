// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a DP over sorted rows: pick at most one cell per row and per value, maximising the score.

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Bitmask over distinct values',
  templateName: 'distinct-value-select-dp',
  title: 'Select cells in grid with maximum score',
  similarProblems: [
    { number: 1466, title: 'Reorder Routes to Make All Paths Lead to the City Zero', relation: 'similar_to', pattern: 'a graph walk over rows' },
    { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'a choice over items with a used-set mask' },
  ],
  code: `def max_score(grid):
    values = sorted({v for row in grid for v in row})
    index = {v: i for i, v in enumerate(values)}
    rows = len(grid)
    dp = {0: 0}
    # each row may pick one cell, and no value may be used twice
    for row in grid:
        new = dp.copy()
        for mask, best in dp.items():
            for v in row:
                bit = 1 << index[v]
                if not mask & bit:
                    key = mask | bit
                    new[key] = max(new.get(key, 0), best + v)
        dp = new
    return max(dp.values())
`,
  commonChanges: [
    { name: 'Distinct rule', text: 'Without the no-repeat rule, drop the mask and keep the row maximum.' },
  ],
  patterns: [
    { name: 'Used-value mask', text: 'Track which values are taken in a bitmask so repeats are blocked.' },
  ],
};
