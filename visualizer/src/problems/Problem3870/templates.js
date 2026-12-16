// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts the commas in a range of integers by the number of digit groups each value has.

const SIMILAR = [
  { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'count a digit property across a range by digit position' },
];

const CODE = `def count_commas(lo, hi):
    total = 0
    for x in range(lo, hi + 1):
        total += (len(str(x)) - 1) // 3   # one comma per full group of three digits
    return total
`;

export const template = {
  category: 'Digit Processing',
  pattern: 'Digit groups of three',
  templateName: 'digit-group-count',
  title: 'Count commas in range',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Separator rule', text: 'Change the group size if the separator rule differs.' },
    { name: 'Range size', text: 'Use a closed-form count per digit length for a large range.' },
  ],
  patterns: [
    { name: 'Digit length', text: 'The comma count of a value depends only on its digit length.' },
    { name: 'Closed form', text: 'Counting by digit length replaces a loop over the range.' },
  ],
};
