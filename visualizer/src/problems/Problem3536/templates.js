// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a pair of largest digits: the best product of two different positions.

const SIMILAR = [
  { number: 1464, title: 'Maximum Product of Two Elements in an Array', relation: 'similar_to', pattern: 'the two largest values give the largest product' },
  { number: 628, title: 'Maximum Product of Three Numbers', relation: 'similar_to', pattern: 'sort, then compare the largest values' },
];

const CODE = `def max_digit_product(n):
    digits = sorted(map(int, str(n)), reverse=True)
    # the two largest digits in different positions give the best product
    return digits[0] * digits[1] if len(digits) >= 2 else 0
`;

export const template = {
  category: 'Math',
  pattern: 'Two largest digits',
  templateName: 'two-largest-digits',
  title: 'Largest product of two digits of a number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Count', text: 'Take the product of more digits when the question asks for three.' },
    { name: 'Smallest', text: 'Use the two smallest digits when the question asks for a minimum.' },
    { name: 'Single digit', text: 'Return zero when the number has fewer than two digits.' },
  ],
  patterns: [
    { name: 'Sort digits', text: 'Sorting the digits puts the best pair at the front.' },
    { name: 'Different positions', text: 'The two digits must come from different positions.' },
  ],
};
