// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the splitting DP: the cheapest cost to split x into ones, using the best split of each smaller value.

const SIMILAR = [
  { number: 279, title: 'Perfect Squares', relation: 'similar_to', pattern: 'best cost to build a number from parts' },
  { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'cheapest combination for each total' },
];

const CODE = `def min_cost_split_into_ones(n, split_cost):
    best = [None] * (n + 1)
    best[1] = 0
    for x in range(2, n + 1):
        options = []
        for a in range(1, x):
            b = x - a
            if best[a] is not None and best[b] is not None:
                options.append(best[a] + best[b] + split_cost(a, b))
        best[x] = min(options) if options else None
    return best[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Cheapest split',
  templateName: 'split-cost-dp',
  title: 'Minimum cost to split into ones',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Split cost', text: 'Change the cost function for each split.' },
    { name: 'Parts', text: 'Allow more than two parts by looping over several pieces.' },
    { name: 'Base case', text: 'Set the cost of the smallest value to match the rule.' },
  ],
  patterns: [
    { name: 'Smaller subproblems', text: 'Each value is built from two smaller values.' },
    { name: 'Unknown marker', text: 'Use None for values not yet computed.' },
    { name: 'Minimum over splits', text: 'Try every split point and keep the cheapest.' },
  ],
};
