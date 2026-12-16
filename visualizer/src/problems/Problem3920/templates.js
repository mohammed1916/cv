// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the best-by-count table: process values in order and update a table indexed by deletions used.

const SIMILAR = [
  { number: 300, title: 'Longest Increasing Subsequence', relation: 'similar_to', pattern: 'best value stored per length or count' },
  { number: 1143, title: 'Longest Common Subsequence', relation: 'similar_to', pattern: 'table of best matches over prefixes' },
];

const CODE = `def max_fixed_points_after_deletions(values, k):
    # best[j] = most fixed points after j deletions, -1 if unreachable
    best = [-1] * (k + 1)
    best[0] = 0
    for pos, v in enumerate(values):
        for j in range(k, -1, -1):
            if best[j] < 0:
                continue
            best[j] = max(best[j], best[j] + 1 if v == pos else best[j])
    return max(best)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Best value per budget',
  templateName: 'budget-table',
  title: 'Maximize fixed points after deletions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Budget meaning', text: 'Index the table by the number of deletions or operations allowed.' },
    { name: 'Gain rule', text: 'Change the test that adds a point for each position.' },
    { name: 'Unreachable states', text: 'Use a sentinel such as negative one for states that cannot be reached.' },
  ],
  patterns: [
    { name: 'Budget table', text: 'Store the best result for each budget used so far.' },
    { name: 'Reverse budget loop', text: 'Iterate the budget downward so each element is used once.' },
    { name: 'Sentinel', text: 'Skip states marked unreachable before combining.' },
  ],
};
