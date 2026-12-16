// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a range formula: count the operations from the digit count of the smallest value and the total.

const SIMILAR = [
  { number: 2094, title: 'Finding 3-Digit Even Numbers', relation: 'similar_to', pattern: 'counting by digits' },
  { number: 1009, title: 'Complement of Base 10 Integer', relation: 'similar_to', pattern: 'bit and digit rules on each value' },
];

const CODE = `def digits_base4(x):
    count = 0
    while x > 0:
        x //= 4
        count += 1
    return count

def ops_for_range(lo, hi):
    total_digits = sum(digits_base4(x) for x in range(lo, hi + 1))
    smallest = digits_base4(lo)
    # each operation removes two divisions in total, so the answer is at least half the total
    return max(smallest, (total_digits + 1) // 2)
`;

export const template = {
  category: 'Math',
  pattern: 'Count by digits, take the larger bound',
  templateName: 'digit-count-bound',
  title: 'Operations to zero a range of integers',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Base', text: 'Change the divisor and the digit count when the base differs.' },
    { name: 'Per-operation', text: 'Change the half-total rule if one operation removes a different amount.' },
    { name: 'Queries', text: 'Sum the per-range answers when several ranges are asked.' },
  ],
  patterns: [
    { name: 'Digit count', text: 'The number of divisions needed for one value is its digit count in the base.' },
    { name: 'Lower bound', text: 'The answer is the larger of the single-value bound and the total bound.' },
  ],
};
