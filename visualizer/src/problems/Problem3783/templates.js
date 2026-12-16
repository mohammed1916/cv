// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template reverses the digits of a number and takes the absolute difference.

const SIMILAR = [
  { number: 7, title: 'Reverse Integer', relation: 'similar_to', pattern: 'rebuild a number from its digits in reverse order' },
  { number: 9, title: 'Palindrome Number', relation: 'similar_to', pattern: 'reverse the digits and compare with the original' },
];

const CODE = `def mirror_distance(n):
    rev = int(str(n)[::-1])           # mirror image of the digits
    return abs(n - rev)
`;

export const template = {
  category: 'Digit Processing',
  pattern: 'Reverse digits',
  templateName: 'reverse-digit-distance',
  title: 'Mirror distance of an integer',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Mirror rule', text: 'Change how digits map when they are reversed, such as skipping leading zeros.' },
    { name: 'Distance', text: 'Keep the absolute value or use the signed difference the statement asks for.' },
  ],
  patterns: [
    { name: 'Text reversal', text: 'Reversing the decimal string makes the mirror a single slice.' },
    { name: 'One comparison', text: 'The distance needs only the original and the mirror value.' },
  ],
};
