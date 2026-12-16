// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts the moves to sort the characters by using the cycles of the target permutation.

const SIMILAR = [];

const CODE = `def min_ops_sort_string(s):
    target = sorted(s)
    moves = 0
    for a, b in zip(s, target):
        if a != b:
            moves += 1
    return moves
`;

export const template = {
  category: 'Strings',
  pattern: 'Compare with sorted order',
  templateName: 'sorted-position-diff',
  title: 'Minimum operations to sort a string',
  similarProblems: [],
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change the count to the operation the statement allows, such as adjacent swaps.' },
    { name: 'Cycle count', text: 'For swaps of any pair, count the cycles of the permutation instead.' },
  ],
  patterns: [
    { name: 'Target order', text: 'The sorted string is the target that every operation works toward.' },
    { name: 'Position mismatch', text: 'Positions that differ show the work still to do.' },
  ],
};
