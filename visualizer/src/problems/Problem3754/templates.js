// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template extracts the non-zero digits, joins them, and multiplies by their sum.

const SIMILAR = [
  { number: 7, title: 'Reverse Integer', relation: 'similar_to', pattern: 'extract digits one at a time with divmod by 10' },
  { number: 1281, title: 'Subtract the Product and Sum of Digits of an Integer', relation: 'similar_to', pattern: 'one pass over the digits that builds a sum and a product' },
];

const CODE = `def concat_nonzero_times_sum(n):
    digits = []
    total = 0
    for ch in str(n):                 # read digits left to right
        if ch != "0":
            digits.append(ch)
            total += int(ch)
    if not digits:
        return 0
    x = int("".join(digits))          # concatenated non-zero digits
    return x * total
`;

export const template = {
  category: 'Digit Processing',
  pattern: 'Digit filter and aggregate',
  templateName: 'digit-filter-aggregate',
  title: 'Concatenate non-zero digits and multiply by their sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Filter rule', text: 'Change which digits are kept, then keep the same concatenate and sum steps.' },
    { name: 'Empty result', text: 'Return the value for no kept digits explicitly.' },
  ],
  patterns: [
    { name: 'Single pass', text: 'One scan over the digits collects both the concatenation and the sum.' },
    { name: 'Text form', text: 'Working on the decimal string keeps the digit order simple.' },
  ],
};
