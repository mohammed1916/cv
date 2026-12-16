// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a repeated reduction: replace neighbours by their sum modulo ten until two digits remain.

const SIMILAR = [
  { number: 2221, title: 'Find Triangular Sum of an Array', relation: 'similar_to', pattern: 'repeatedly combine neighbours until one value is left' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a direct check on the values' },
];

const CODE = `def digits_equal_after_reduction(s):
    digits = [int(c) for c in s]
    while len(digits) > 2:
        digits = [(digits[i] + digits[i + 1]) % 10 for i in range(len(digits) - 1)]
    return digits[0] == digits[1]
`;

export const template = {
  category: 'String',
  pattern: 'Reduce pairs until two remain',
  templateName: 'pairwise-reduce',
  title: 'Check two digits after repeated pair sums',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Modulus', text: 'Change the modulus to match a different base.' },
    { name: 'Stop size', text: 'Change the stop size to reduce to a different count.' },
    { name: 'Compare rule', text: 'Change the final comparison when the stop rule is different.' },
  ],
  patterns: [
    { name: 'Pairwise reduce', text: 'Each pass shortens the list by one and keeps the state small.' },
    { name: 'Stop early', text: 'The loop stops once the target number of values remains.' },
  ],
};
