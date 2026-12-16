// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = "def sumOfEncryptedInt(nums):\n    total = 0\n    for x in nums:\n        digits = str(x)\n        largest = max(digits)\n        total += int(largest * len(digits))\n    return total";

export const template = {
  category: "Array",
  pattern: "Array + Math",
  templateName: "find-the-sum-of-encrypted-integers",
  title: "Find the Sum of Encrypted Integers",
  similarProblems: [
    { number: 2535, title: 'Difference Between Element Sum and Digit Sum of an Array', relation: 'similar_to', pattern: 'digit by digit arithmetic on every number' },
    { number: 1295, title: 'Find Numbers with Even Number of Digits', relation: 'similar_to', pattern: 'inspect the digits of each array value' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Smallest digit', text: 'Replace the largest digit with the smallest to change the encryption rule.' },
    { name: 'Product not sum', text: 'Multiply the encrypted values instead of adding them.' },
  ],
  patterns: [
    { name: 'Largest digit', text: 'Find the largest digit of each number.' },
    { name: 'Rebuild', text: 'Write that digit as many times as the number has digits, then add the results.' },
  ],
};
