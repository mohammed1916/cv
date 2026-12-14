// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def remove_digit(number, digit):\n    best = None\n    for i, ch in enumerate(number):\n        if ch == digit:\n            candidate = number[:i] + number[i + 1:]\n            if best is None or candidate > best:\n                best = candidate\n    return best\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Math",
  templateName: "remove-digit-from-number-to-maximize-result",
  title: "Remove Digit From Number to Maximize Result",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Try removing each occurrence of the digit and keep the largest resulting number." }],
};
