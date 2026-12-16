// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = "def harshad_digit_sum(x):\n    total = 0\n    rest = x\n    while rest > 0:\n        total += rest % 10\n        rest //= 10\n    if x % total == 0:\n        return total\n    return -1\n";

export const template = {
  category: "Math",
  pattern: 'Digit sum divisibility',
  templateName: "harshad-number",
  title: "Harshad Number",
  similarProblems: [
    { number: 1281, title: 'Subtract the Product and Sum of Digits of an Integer', relation: 'similar_to', pattern: 'digit arithmetic on a number' },
    { number: 258, title: 'Add Digits', relation: 'similar_to', pattern: 'repeated digit sums' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Other base', text: 'Compute the digit sum in a different base.' },
    { name: 'Range check', text: 'Apply the test to a whole range of numbers.' },
  ],
  patterns: [
    { name: 'Digit sum', text: 'Add the decimal digits.' },
    { name: 'Divisibility', text: 'If the number divides evenly by its digit sum, return the sum, else minus one.' },
  ],
};
