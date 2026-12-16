// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template builds the answer bit by bit from the highest bit, keeping each bit only when a valid choice remains.

const SIMILAR = [
  { number: 1318, title: 'Minimum Flips to Make a OR b Equal to c', relation: 'similar_to', pattern: 'decide bits from the top with a bitwise check' },
];

const CODE = `from itertools import product

def min_bitwise_or_from_grid(grid):
    rows = [set(row) for row in grid]
    best = None
    for pick in product(*[sorted(r) for r in rows]):
        value = 0
        for v in pick:
            value |= v
        if best is None or value < best:
            best = value
    return best
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Bitwise OR over choices',
  templateName: 'bitwise-or-choice',
  title: 'Minimum bitwise OR from grid',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Grid rule', text: 'Change which cells can be picked, such as one per row or per column.' },
    { name: 'Search', text: 'Replace the brute force with a bit-by-bit feasibility check when the grid is large.' },
  ],
  patterns: [
    { name: 'OR as a set of bits', text: 'OR only adds bits, so the answer is decided by the bits it must have.' },
    { name: 'Choice per row', text: 'One value per row gives the candidate set.' },
  ],
};
