// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the parity DP over nodes: each node either flips its value or not, and the number of flips must be even.

const SIMILAR = [
  { number: 198, title: 'House Robber', relation: 'similar_to', pattern: 'best value with a choice per item and a state' },
];

const CODE = `def max_sum_after_flips(values, k):
    even = 0                          # best sum with an even number of flipped items
    odd = float("-inf")               # best sum with an odd number of flipped items
    for v in values:
        flip = v ^ k                  # value after one operation on this item
        even, odd = (
            max(even + v, odd + flip),   # keep, or flip: parity of flips stays even
            max(odd + v, even + flip),   # keep, or flip: parity of flips becomes odd
        )
    return even
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Parity state with choices',
  templateName: 'parity-state-choice',
  title: 'Find the maximum sum of node values',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change the flip rule to the operation in the statement.' },
    { name: 'Structure', text: 'Use a tree DP when the items are connected nodes.' },
  ],
  patterns: [
    { name: 'Parity state', text: 'Track whether an even or odd number of changes has been made.' },
    { name: 'Choice per item', text: 'Each item either keeps its value or takes the changed value.' },
  ],
};
