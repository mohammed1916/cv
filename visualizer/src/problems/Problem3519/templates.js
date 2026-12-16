// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "from math import comb\n\nMOD = 10**9 + 7\n\ndef to_base(x, b):\n    if x == 0:\n        return [0]\n    digits = []\n    while x:\n        digits.append(x % b)\n        x //= b\n    return digits[::-1]\n\ndef count_up_to(x, b):\n    if x < 0:\n        return 0\n    digits = to_base(x, b)\n    length = len(digits)\n    total = 1\n    for k in range(1, length):\n        total += comb(b + k - 2, k)\n    lo = 1\n    for i in range(length):\n        rem = length - i - 1\n        for d in range(lo, digits[i]):\n            total += comb(rem + (b - d) - 1, rem)\n        if digits[i] < lo:\n            break\n        lo = digits[i]\n        if i == length - 1:\n            total += 1\n    return total\n\ndef count_non_decreasing(l, r, b):\n    return (count_up_to(int(r), b) - count_up_to(int(l) - 1, b)) % MOD\n";

export const template = {
  category: "Math",
  pattern: "Math + Digit DP",
  templateName: "count-numbers-with-non-decreasing-digits",
  title: "Count Numbers with Non-Decreasing Digits",
  similarProblems: [
    { number: 902, title: 'Numbers At Most N Given Digit Set', relation: 'similar_to', pattern: 'count numbers up to a bound digit by digit' },
    { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'count over each digit position' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Strictly increasing', text: 'Digits must now rise strictly, so each next digit is greater, not equal.' },
    { name: 'Other base', text: 'Another base changes the digit set and the bound conversion.' },
    { name: 'Leading digits', text: 'A bound with fewer digits adds a separate shorter-number count.' },
  ],
  patterns: [{ name: 'Core idea', text: "Count the base-b numbers up to a bound whose digits never decrease, walking the bound digit by digit and adding closed-form counts of the completions." }],
};
