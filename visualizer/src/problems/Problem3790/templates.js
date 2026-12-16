// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tracks remainders modulo the divisor so the search for a valid number stays finite.

const SIMILAR = [
  { number: 1015, title: 'Smallest Integer Divisible by K', relation: 'similar_to', pattern: 'track remainders and stop when a remainder repeats' },
  { number: 166, title: 'Fraction to Recurring Decimal', relation: 'similar_to', pattern: 'remainders repeat, so remember each one seen' },
];

const CODE = `def smallest_all_ones_multiple(k):
    # the number is 111...1, and its remainder mod k follows r = (10 * r + 1) % k
    r = 0
    for length in range(1, k + 1):
        r = (10 * r + 1) % k
        if r == 0:
            return length
    return -1
`;

export const template = {
  category: 'Modular Arithmetic',
  pattern: 'Remainder walk',
  templateName: 'remainder-walk-first-zero',
  title: 'Smallest all-ones multiple',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Digit', text: 'If the repeated digit changes, update the remainder step to the new digit.' },
    { name: 'Impossible case', text: 'Return the sentinel when the remainders never reach zero.' },
  ],
  patterns: [
    { name: 'Remainder state', text: 'Only the remainder matters, so at most k states are visited.' },
    { name: 'Repeat bound', text: 'Remainders repeat within k steps, so the loop has a fixed bound.' },
  ],
};
