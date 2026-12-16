// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the digit scan: peel digits off with modulo and integer division, then test each one.

const SIMILAR = [
  { number: 728, title: 'Self Dividing Numbers', relation: 'similar_to', pattern: 'check each digit of a number against the number itself' },
  { number: 2269, title: 'Find the K-Beauty of a Number', relation: 'similar_to', pattern: 'slide over digit substrings and test divisibility' },
];

const CODE = `def count_digits_that_divide(num):
    count = 0
    rest = num
    while rest > 0:
        digit = rest % 10
        if digit != 0 and num % digit == 0:
            count += 1
        rest //= 10
    return count
`;

export const template = {
  category: 'Math',
  pattern: 'Digit scan',
  templateName: 'digit-peel-divisibility',
  title: 'Count digits that divide a number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Digit source', text: 'Read digits from a string instead of arithmetic when the input is already text.' },
    { name: 'Zero digits', text: 'Skip zero digits before the modulo test, since division by zero is undefined.' },
  ],
  patterns: [
    { name: 'Peel from the end', text: 'Repeated modulo and integer division visit every digit once.' },
    { name: 'Test against the original', text: 'Divide the original number, not the running remainder, when checking each digit.' },
  ],
};
