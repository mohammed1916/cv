// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template removes the vowels from the end of the string while the rule still holds.

const SIMILAR = [
  { number: 1119, title: 'Remove Vowels from a String', relation: 'similar_to', pattern: 'filter characters by a vowel set' },
];

const CODE = `def trim_trailing_vowels(s):
    vowels = set("aeiou")
    end = len(s)
    while end > 0 and s[end - 1] in vowels:
        end -= 1
    return s[:end]
`;

export const template = {
  category: 'Strings',
  pattern: 'Trim from the end',
  templateName: 'trim-suffix-class',
  title: 'Trim trailing vowels',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Class', text: 'Change the set to the character class in the statement.' },
    { name: 'Direction', text: 'Trim from the front instead if the statement says so.' },
  ],
  patterns: [
    { name: 'Suffix scan', text: 'Only the end of the string is inspected until the rule fails.' },
    { name: 'Slice result', text: 'One slice returns the kept prefix.' },
  ],
};
