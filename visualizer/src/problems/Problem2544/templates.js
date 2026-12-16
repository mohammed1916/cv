// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the digit walk with alternating sign: read the digits in order and flip the sign after each.

const CODE = `def alternating_digit_sum(n):
    total = 0
    sign = 1
    for digit in str(n):
        total += sign * int(digit)     # the first digit is positive
        sign = -sign
    return total
`;

const SIMILAR = [
  { number: 2535, title: 'Difference Between Element Sum and Digit Sum of an Array', relation: 'general_pattern', pattern: 'walk the digits of each number' },
  { number: 1281, title: 'Subtract the Product and Sum of Digits of an Integer', relation: 'similar_to', pattern: 'digit walk with a running accumulator' },
];

export const template = {
  category: 'Math',
  pattern: 'Digit walk with alternating sign',
  templateName: 'digit-walk-alternating',
  title: 'Alternating sum of the digits of a number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Starting sign', text: 'Start with negative to flip the result.' },
    { name: 'Digit source', text: 'Use integer division by ten instead of text when the value is large.' },
    { name: 'Other bases', text: 'Replace the digit extraction with the base conversion, keeping the sign step.' },
  ],
  patterns: [
    { name: 'Sign flips each step', text: 'Alternating signs come from one variable that flips each step.' },
    { name: 'One pass', text: 'Each digit is read once.' },
    { name: 'Positional order', text: 'The digits are read from the most significant end.' },
  ],
};
