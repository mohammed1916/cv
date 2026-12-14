// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def sumOfEncryptedInt(nums):\n    total = 0\n    for x in nums:\n        digits = str(x)\n        largest = max(digits)\n        total += int(largest * len(digits))\n    return total";

export const template = {
  category: "Array",
  pattern: "Array + Math",
  templateName: "find-the-sum-of-encrypted-integers",
  title: "Find the Sum of Encrypted Integers",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Replace every digit of each number with its largest digit and add the results." }],
};
