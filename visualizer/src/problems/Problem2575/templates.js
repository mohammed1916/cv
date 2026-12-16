// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a running remainder: track the value mod m digit by digit, and record whether it is zero.

const SIMILAR = [
  { number: 1015, title: 'Smallest Integer Divisible by K', relation: 'similar_to', pattern: 'track a remainder as digits are appended' },
  { number: 1360, title: 'Number of Days Between Two Dates', relation: 'similar_to', pattern: 'carry a running value one step at a time' },
];

const CODE = `def divisibility_array(word, m):
    result = []
    rem = 0
    for ch in word:
        rem = (rem * 10 + int(ch)) % m   # remainder of the prefix so far
        result.append(1 if rem == 0 else 0)
    return result
`;

export const template = {
  category: 'Math',
  pattern: 'Prefix remainder',
  templateName: 'prefix-remainder-scan',
  title: 'Find the divisibility array of a string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Modulus', text: 'Change m; the remainder update stays the same.' },
    { name: 'Output value', text: 'Record the remainder itself instead of the zero flag when the array needs it.' },
  ],
  patterns: [
    { name: 'Keep the remainder small', text: 'Reduce modulo m at each step so the number never grows.' },
    { name: 'Prefix values', text: 'Each answer depends only on the prefix ending at that position.' },
  ],
};
