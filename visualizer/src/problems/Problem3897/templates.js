// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template orders the segments with a comparison that puts the better concatenation first, then builds the value.

const SIMILAR = [
  { number: 179, title: 'Largest Number', relation: 'similar_to', pattern: 'custom order that compares concatenations to decide which piece goes first' },
];

const CODE = `MOD = 10**9 + 7
from functools import cmp_to_key

def max_concatenated_value(segments):
    def better_first(a, b):
        return -1 if a + b > b + a else (1 if a + b < b + a else 0)
    ordered = sorted(segments, key=cmp_to_key(better_first))
    value = 0
    for s in ordered:
        value = (value * (2 ** len(s)) + int(s, 2)) % MOD
    return value
`;

export const template = {
  category: 'Greedy',
  pattern: 'Order pieces by concatenation',
  templateName: 'concat-order-compare',
  title: 'Maximum value of concatenated binary segments',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Segment order', text: 'Change the comparison if the statement fixes the order of some segments.' },
    { name: 'Value', text: 'Change the value formula to the one in the statement.' },
  ],
  patterns: [
    { name: 'Pairwise order', text: 'Two segments are best ordered by which concatenation is larger.' },
    { name: 'Build the value', text: 'Each segment shifts the running value by its length.' },
  ],
};
