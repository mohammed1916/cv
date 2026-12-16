// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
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
  similarProblems: [
    { number: 343, title: 'Integer Break', relation: 'similar_to', pattern: 'split a number to maximise a product, balanced near the root' },
    { number: 650, title: '2 Keys Keyboard', relation: 'similar_to', pattern: 'combine growth and copy steps' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Other operations', text: 'If growth steps cost differently, adjust the cost per step but keep the square-root range.' },
    { name: 'Target sum', text: 'A different target k only moves the best value.' },
  ],
  patterns: [
    { name: 'Enumerate the base', text: 'Try each final value up to the square root.' },
    { name: 'Add the copies', text: 'Steps equal increments plus the copies needed to reach the sum.' },
  ],
};
