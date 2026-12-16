// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the character-to-bits map: write each character as a fixed-width binary string, then test the palindrome.

const SIMILAR = [
  { number: 125, title: 'Valid Palindrome', relation: 'similar_to', pattern: 'two pointers on cleaned characters' },
  { number: 9, title: 'Palindrome Number', relation: 'similar_to', pattern: 'mirror test on the digits' },
];

const CODE = `def check_ascii_palindromic(s):
    bits = "".join(format(ord(c), "08b") for c in s)
    return bits == bits[::-1]
`;

export const template = {
  category: 'Strings',
  pattern: 'Palindrome on encoded bits',
  templateName: 'bit-palindrome-check',
  title: 'Check ASCII palindromic',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Width', text: 'Change the bit width used for each character.' },
    { name: 'Encoding', text: 'Encode with a different base when the task asks for it.' },
    { name: 'Direct test', text: 'Compare characters directly when the encoding is not needed.' },
  ],
  patterns: [
    { name: 'Encode first', text: 'Turn each character into a fixed-width code.' },
    { name: 'Reverse test', text: 'A palindrome equals its reverse.' },
    { name: 'Fixed width', text: 'Fixed-width codes keep the boundaries clear.' },
  ],
};
