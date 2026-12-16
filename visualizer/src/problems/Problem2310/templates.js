// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tries counts 1 to 10 and checks whether count * k reaches num with the right last digit.

const SIMILAR = [
  { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'fewest items that reach a target total' },
  { number: 2180, title: 'Count Integers With Even Digit Sum', relation: 'similar_to', pattern: 'digit rules on a small set of numbers' },
];

const CODE = `function minNumbers(num, k) {
  if (num === 0) return 0
  for (let count = 1; count <= 10; count++) {
    if (count * 10 > num && count > num) break
    if ((num - count * k) % 10 === 0 && num - count * k >= 0) return count
  }
  return -1
}`;

export const template = {
  category: 'Math',
  pattern: 'Try small counts against the last digit',
  templateName: 'count-units-digit',
  title: 'Sum of numbers with units digit k',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Zero target', text: 'A target of zero needs no numbers, so the answer is 0.' },
    { name: 'Digit k', text: 'Each number ends in k, so the total ends in count times k modulo ten.' },
    { name: 'No solution', text: 'If no count from 1 to 10 works, the answer is -1.' },
  ],
  patterns: [
    { name: 'Units digit', text: 'Only the count matters for the last digit, so small counts are enough.' },
    { name: 'Upper count bound', text: 'Ten numbers are the largest count that can be the fewest needed.' },
    { name: 'Subtract and test', text: 'Subtract count times k from num and test divisibility by ten.' },
  ],
};
