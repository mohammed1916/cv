// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def harshad_digit_sum(x):\n    total = 0\n    rest = x\n    while rest > 0:\n        total += rest % 10\n        rest //= 10\n    if x % total == 0:\n        return total\n    return -1\n";

export const template = {
  category: "Math",
  pattern: "Math",
  templateName: "harshad-number",
  title: "Harshad Number",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "A Harshad number is divisible by its digit sum, so add the digits and test the divisibility." }],
};
