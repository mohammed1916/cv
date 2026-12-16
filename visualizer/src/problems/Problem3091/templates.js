// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the trade-off scan: try every number of copies and take the cheapest total of copies plus increments.

const SIMILAR = [
  { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'try each option and keep the fewest steps' },
];

const CODE = `def min_operations(k):
    best = k - 1                          # all increments on one element
    for copies in range(1, k + 1):        # how many equal elements we end with
        value = -(-k // copies)           # smallest value so copies * value >= k
        ops = (copies - 1) + (value - 1)  # duplicates plus increments
        best = min(best, ops)
    return best
`;

export const template = {
  category: 'Enumeration',
  pattern: 'Trade-off over a small parameter',
  templateName: 'enumerate-trade-off',
  title: 'Apply operations to make sum greater than or equal to k',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost per action', text: 'Change the operation counts when each action costs a different amount.' },
    { name: 'Starting array', text: 'Start from the given values instead of a single element.' },
  ],
  patterns: [
    { name: 'Enumerate the split', text: 'Try each number of copies and solve the rest in closed form.' },
    { name: 'Ceiling division', text: 'The smallest value that reaches a target uses a ceiling.' },
  ],
};
