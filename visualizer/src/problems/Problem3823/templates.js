// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template reverses the letters with two pointers, then reverses the special characters among themselves.

const SIMILAR = [
  { number: 344, title: 'Reverse String', relation: 'similar_to', pattern: 'two pointers that swap from both ends' },
];

const CODE = `def reverse_letters_then_specials(s):
    chars = list(s)

    def reverse_subset(is_target):
        idx = [i for i, c in enumerate(chars) if is_target(c)]
        vals = [chars[i] for i in idx]
        for i, v in zip(idx, reversed(vals)):
            chars[i] = v

    reverse_subset(str.isalpha)       # letters first
    reverse_subset(lambda c: not c.isalpha())   # then the other characters
    return "".join(chars)
`;

export const template = {
  category: 'Strings',
  pattern: 'Reverse by class',
  templateName: 'reverse-by-class',
  title: 'Reverse letters then special characters in a string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Class split', text: 'Change the character classes to the groups the statement defines.' },
    { name: 'Order', text: 'Swap the order of the two reversals if the statement says so.' },
  ],
  patterns: [
    { name: 'Positions by class', text: 'Each class keeps its own positions, and only the values move.' },
    { name: 'Reverse values', text: 'Reversing the values of a class keeps its slots fixed.' },
  ],
};
