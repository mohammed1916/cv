// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks each index of a digit string against a condition on its own digit.

const SIMILAR = [
  { number: 1295, title: 'Find Numbers with Even Number of Digits', relation: 'similar_to', pattern: 'test each position with a simple digit rule' },
];

const CODE = `def good_indices(s):
    result = []
    for i, ch in enumerate(s):
        if int(ch) == i % 10:        # digit equals the index modulo ten
            result.append(i)
    return result
`;

export const template = {
  category: 'Digit Processing',
  pattern: 'Index-digit check',
  templateName: 'index-digit-check',
  title: 'Good indices in a digit string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Rule', text: 'Change the test between the digit and the index to the statement rule.' },
    { name: 'Output', text: 'Return the indices, a count or the digits, as the statement asks.' },
  ],
  patterns: [
    { name: 'One pass', text: 'Each index is tested independently.' },
    { name: 'Digit value', text: 'Convert each character to a number before the test.' },
  ],
};
