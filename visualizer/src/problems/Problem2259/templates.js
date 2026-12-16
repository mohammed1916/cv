// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def remove_digit(number, digit):\n    best = None\n    for i, ch in enumerate(number):\n        if ch == digit:\n            candidate = number[:i] + number[i + 1:]\n            if best is None or candidate > best:\n                best = candidate\n    return best\n";

export const template = {
  category: "Greedy",
  pattern: "Try each occurrence, keep the best string",
  templateName: "remove-digit-from-number-to-maximize-result",
  title: "Remove Digit From Number to Maximize Result",
  similarProblems: [
    { number: 402, title: "Remove K Digits", relation: "similar_to", pattern: "choose which digit to drop to leave the best number" },
    { number: 1323, title: "Maximum 69 Number", relation: "similar_to", pattern: "change one digit to get the largest value" },
    { number: 670, title: "Maximum Swap", relation: "similar_to", pattern: "a single edit that makes a number as large as possible" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Remove several digits", text: "With more than one removal, use a stack so a smaller digit before a bigger one is dropped first." },
    { name: "Smallest result", text: "To minimize instead, remove the first digit that is greater than its next digit." },
  ],
  patterns: [
    { name: "Compare strings", text: "All results have the same length, so comparing them as strings gives the same order as comparing numbers." },
    { name: "Every occurrence", text: "Try each place where the digit appears and keep the largest string." },
  ],
};
