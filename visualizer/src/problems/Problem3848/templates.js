// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template checks each digit of the number against the digit-wise rule in a single loop.

const SIMILAR = [
  { number: 1295, title: 'Find Numbers with Even Number of Digits', relation: 'similar_to', pattern: 'check the digits of a number one at a time' },
];

const CODE = `def is_digitorial_permutation(n):
    digits = str(n)
    if sorted(digits) != sorted(str(sum(int(d) for d in digits))):
        return False
    return True
`;

export const template = {
  category: 'Digit Processing',
  pattern: 'Digit multiset check',
  templateName: 'digit-multiset-check',
  title: 'Check digitorial permutation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Digit rule', text: 'Change the digit transform to the rule in the statement.' },
    { name: 'Comparison', text: 'Compare the sorted digit lists in the way the statement needs.' },
  ],
  patterns: [
    { name: 'Digit multiset', text: 'Two numbers are permutations when their sorted digits match.' },
    { name: 'Single pass', text: 'One pass gathers the digits and their derived value.' },
  ],
};
