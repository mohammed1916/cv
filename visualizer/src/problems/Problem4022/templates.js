// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the digit-block walk: skip whole blocks of numbers by length until the position falls inside one.

const SIMILAR = [
  { number: 400, title: 'Nth Digit', relation: 'variation_of', pattern: 'skip blocks of numbers by digit count' },
  { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'count and locate digits by position' },
];

const CODE = `def digit_at_position(k):
    width = 1
    count = 9
    start = 1
    while k > width * count:
        k -= width * count
        width += 1
        count *= 10
        start *= 10
    number = start + (k - 1) // width
    return int(str(number)[(k - 1) % width])
`;

export const template = {
  category: 'Math',
  pattern: 'Skip digit blocks',
  templateName: 'digit-block-walk',
  title: 'Digit at a position in an infinite digit string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Block size', text: 'Change the number of digits in each block.' },
    { name: 'Sequence', text: 'Change the sequence to a different concatenation.' },
    { name: 'Indexing', text: 'Shift the position by one when the task is zero-based.' },
  ],
  patterns: [
    { name: 'Block skipping', text: 'Remove whole blocks until the position is inside one.' },
    { name: 'Index inside number', text: 'Find the number, then the digit inside it.' },
    { name: 'One based', text: 'Keep the positions one-based to match the statement.' },
  ],
};
