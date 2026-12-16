// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template writes n in each base from 2 to n minus 2 and checks the digits from both ends; one mismatch makes the answer false.

const SIMILAR = [
  { number: 9, title: 'Palindrome Number', relation: 'similar_to', pattern: 'compare digits from the outside in' },
  { number: 906, title: 'Super Palindromes', relation: 'similar_to', pattern: 'palindrome checks on digit sequences' },
];

const CODE = `function isStrictlyPalindromic(n) {
  for (let base = 2; base <= n - 2; base++) {
    const digits = toBase(n, base)
    let l = 0
    let r = digits.length - 1
    while (l < r) {
      if (digits[l] !== digits[r]) return false
      l++
      r--
    }
  }
  return true
}`;

export const template = {
  category: 'Math',
  pattern: 'Digit palindrome in every base',
  templateName: 'digits-palindrome-every-base',
  title: 'Strictly palindromic number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Base range', text: 'The bases checked run from 2 to n minus 2, so small n has few or no bases to test.' },
    { name: 'Early exit', text: 'The first base with a mismatch settles the answer as false.' },
    { name: 'Small n', text: 'For n of 4 or less, no base is checked and the answer is true.' },
  ],
  patterns: [
    { name: 'Digits in a base', text: 'Repeated division by the base produces the digits, least significant first.' },
    { name: 'Outside-in check', text: 'Two pointers compare the outer digits and move inward.' },
    { name: 'Every base must pass', text: 'One failing base is enough to reject n.' },
  ],
};
