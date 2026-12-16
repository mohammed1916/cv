// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a digit check: build the concatenation of n, 2n and 3n and test that it uses each digit 1 to 9 once.

const SIMILAR = [
  { number: 1295, title: 'Find Numbers with Even Number of Digits', relation: 'similar_to', pattern: 'inspect the digits of a number' },
  { number: 242, title: 'Valid Anagram', relation: 'similar_to', pattern: 'compare the multiset of characters with an expected one' },
];

const CODE = `def isFascinating(n):
    s = str(n) + str(2 * n) + str(3 * n)
    return len(s) == 9 and set(s) == set("123456789")
`;

export const template = {
  category: 'Strings',
  pattern: 'Digit multiset check',
  templateName: 'concat-digit-set',
  title: 'Check if the number is fascinating',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Multipliers', text: 'Change the multiplier list; the concatenation and check stay the same.' },
    { name: 'Digit range', text: 'Change the required digit set when it is not 1 to 9.' },
  ],
  patterns: [
    { name: 'Concatenate then check', text: 'Join the strings and check length and digit set together.' },
    { name: 'Set comparison', text: 'A set comparison catches both missing and repeated digits.' },
  ],
};
