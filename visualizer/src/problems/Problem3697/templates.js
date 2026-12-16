// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template splits a number into digit-times-place-value parts, largest place first.

const SIMILAR = [
  { number: 1399, title: 'Count Largest Group', relation: 'similar_to', pattern: 'work with the digits of a number' },
  { number: 2520, title: 'Count the Digits That Divide a Number', relation: 'similar_to', pattern: 'split a number into its decimal digits' },
];

const CODE = `def decimal_representation(n):
    digits = str(n)
    parts = []
    for i, ch in enumerate(digits):
        d = int(ch)
        if d:                            # zero digits add no component
            parts.append(d * 10 ** (len(digits) - 1 - i))
    return parts
`;

export const template = {
  category: 'Math',
  pattern: 'Digits times place values',
  templateName: 'digit-place-split',
  title: 'Compute decimal representation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Base', text: 'Change the digit extraction when the representation uses another base.' },
    { name: 'Zeros', text: 'Include zero parts only when the statement asks for them.' },
  ],
  patterns: [
    { name: 'Read digits', text: 'Each digit is read with its position, which fixes its place value.' },
    { name: 'Largest first', text: 'Listing from the leading digit gives the components in decreasing size.' },
  ],
};
