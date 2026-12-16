// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the row-by-row DP: keep the best value for each count of rooks placed so far.

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Best value per count of placed items',
  templateName: 'best-by-count-dp',
  title: 'Maximum value sum by placing three rooks',
  similarProblems: [
    { number: 2140, title: 'Solving Questions With Brainpower', relation: 'similar_to', pattern: 'choose a limited number of items with a best-so-far table' },
    { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'a table over how many items were used' },
  ],
  code: `def max_value_sum(board):
    NEG = float("-inf")
    # dp[k] = best sum using k rooks in the rows processed so far
    dp = [0, NEG, NEG, NEG]
    for row in board:
        new = dp[:]
        for k in range(3):
            for c, val in enumerate(row):
                new[k + 1] = max(new[k + 1], dp[k] + val)
        dp = new
    return dp[3]
`,
  commonChanges: [
    { name: 'Count', text: 'Change how many pieces are placed; the table grows by one entry.' },
    { name: 'Conflict rule', text: 'Forbidding shared columns needs a bitmask over columns.' },
  ],
  patterns: [
    { name: 'Best per count', text: 'Keep only the best value for each number of items used.' },
  ],
};
