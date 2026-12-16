// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Take the smallest positive values in order, skipping any whose partner that sums to k is already taken.

const SIMILAR = [
  { number: 2897, title: 'Apply Operations on Array to Maximize Sum of Squares', relation: 'similar_to', pattern: 'greedy use of the smallest values' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'partner value check with a set' },
  { number: 2116, title: 'Check if a Parentheses String Can Be Valid', relation: 'similar_to', pattern: 'greedy on pairs' },
];

const CODE = `taken = set()
total = 0
x = 1
while len(taken) < n:
    if k - x not in taken and x != k - x:    # skip a value whose partner is taken
        taken.add(x); total += x
    x += 1
return total
`;

export const template = {
  category: 'Greedy',
  pattern: 'Smallest values, skip partners of k',
  templateName: 'smallest-skip-partner',
  title: 'Determine the Minimum Sum of a k-avoiding Array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count', text: 'Change n to pick more values.' },
    { name: 'Partner', text: 'A value and its partner k - x cannot both be used.' },
    { name: 'Smallest first', text: 'Take small values first.' },
  ],
  patterns: [
    { name: 'Greedy small', text: 'The smallest free values give the minimum sum.' },
    { name: 'Partner skip', text: 'A value is skipped when its partner is already taken.' },
    { name: 'Set check', text: 'Membership keeps each test constant time.' },
  ],
};
