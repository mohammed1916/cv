// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template reverses a prefix of the string and keeps the rest unchanged.

const SIMILAR = [
  { number: 344, title: 'Reverse String', relation: 'similar_to', pattern: 'reverse a sequence with two pointers or a slice' },
  { number: 541, title: 'Reverse String II', relation: 'similar_to', pattern: 'reverse a chosen prefix of each block' },
];

const CODE = `def reverse_string_prefix(s, k):
    cut = min(k, len(s))
    return s[:cut][::-1] + s[cut:]
`;

export const template = {
  category: 'Strings',
  pattern: 'Reverse a prefix',
  templateName: 'prefix-reverse-slice',
  title: 'Reverse string prefix',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Prefix length', text: 'Change the cut point to the length rule in the statement.' },
    { name: 'Short input', text: 'Clamp the prefix length to the string length.' },
  ],
  patterns: [
    { name: 'Slice split', text: 'Splitting the string at one index keeps the work to two slices.' },
    { name: 'Unchanged tail', text: 'Characters after the prefix are copied as they are.' },
  ],
};
