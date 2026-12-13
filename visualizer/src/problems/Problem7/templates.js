// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the digit-pop method: remove the last digit of x, then push it onto the result
// only after checking that the next value stays inside the signed 32-bit range.

const SIMILAR = [
  { number: 8, title: 'String to Integer (atoi)', relation: 'similar_to', pattern: 'build a number digit by digit and check the 32-bit bounds before each step' },
  { number: 9, title: 'Palindrome Number', relation: 'similar_to', pattern: 'extract digits with modulo and division by ten' },
  { number: 1281, title: 'Subtract the Product and Sum of Digits of an Integer', relation: 'similar_to', pattern: 'peel off the last digit with modulo and division by ten in a single loop' },
];

const CODE = `def reverse(x: int) -> int:
    LOWER, UPPER = -2**31, 2**31 - 1
    res = 0
    while x != 0:
        digit = x % 10 if x > 0 else x % -10   # keep the sign of x
        x = int(x / 10)                         # drop the digit, truncate toward zero
        if res > UPPER // 10 or (res == UPPER // 10 and digit > 7):
            return 0
        if res < int(LOWER / 10) or (res == int(LOWER / 10) and digit < -8):
            return 0
        res = res * 10 + digit
    return res
`;

export const template = {
  category: 'Math',
  pattern: 'Digit pop with an overflow guard',
  templateName: 'digit-pop-overflow-guard',
  title: 'Reverse an integer within the 32-bit range',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bound check', text: 'Check res against the bound divided by ten before the push, because res × 10 + digit is the next value.' },
    { name: 'Sign handling', text: 'Negative x keeps its sign: the remainder of a negative number is negative in Python for the x % -10 form.' },
    { name: 'Result on overflow', text: 'Return 0 as soon as a bound would be passed, instead of computing a value that cannot be stored.' },
  ],
  patterns: [
    { name: 'Check before pushing', text: 'The bound must hold before res × 10 + digit is formed, so the intermediate value never overflows.' },
    { name: 'Pop until empty', text: 'Each pass removes one digit from the end of x, so the loop runs once per digit.' },
    { name: 'Truncate toward zero', text: 'Dividing by ten and truncating keeps the sign and removes exactly the last digit.' },
  ],
};
