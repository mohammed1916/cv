// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a trim from the right: drop the trailing zeros by scanning back from the end.

const SIMILAR = [
  { number: 58, title: 'Length of Last Word', relation: 'similar_to', pattern: 'scan a string from the end past unwanted characters' },
  { number: 66, title: 'Plus One', relation: 'similar_to', pattern: 'walk the digits from the last one toward the front' },
];

const CODE = `def removeTrailingZeros(num):
    end = len(num)
    while end > 1 and num[end - 1] == "0":
        end -= 1
    return num[:end]
`;

export const template = {
  category: 'Strings',
  pattern: 'Scan from the end',
  templateName: 'trim-from-end',
  title: 'Remove trailing zeros from a string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Character', text: 'Change the character being trimmed.' },
    { name: 'Keep rule', text: 'Keep at least one character when the whole string is trimmable.' },
  ],
  patterns: [
    { name: 'Back scan', text: 'Work from the end so you stop at the first kept character.' },
    { name: 'Slice once', text: 'Return a single slice instead of building the string again.' },
  ],
};
