// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: digit substitution extremes. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1323, title: "Maximum 69 Number", relation: "similar_to", pattern: "replace the first 6 with 9 and nothing else" },
  { number: 2165, title: "Smallest Value of the Rearranged Number", relation: "similar_to", pattern: "order digits by a sign-aware rule" },
  { number: 1085, title: "Sum of Digits in the Minimum Number", relation: "similar_to", pattern: "digit scan on the smallest value" },
];

const CODE = "def max_min_difference(num):\n    text = str(num)\n    big = text\n    for ch in text:\n        if ch != '9':\n            big = text.replace(ch, '9')\n            break\n    small = text\n    if text[0] != '1':\n        small = text.replace(text[0], '1')\n    else:\n        for ch in text[1:]:\n            if ch not in '01':\n                small = text.replace(ch, '0')\n                break\n    return int(big) - int(small)\n";

export const template = {
  category: "Greedy",
  pattern: "Digit substitution extremes",
  templateName: "digit-substitution-extremes",
  title: "Max Difference You Can Get From Changing an Integer",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Digit to replace", text: "Pick the first digit that is not the target digit; every copy of it changes at once." },
    { name: "Leading zero", text: "A leading digit may not become 0, so the minimum scan starts at index 1." },
    { name: "Single digit", text: "With one digit the two substitutions cancel out and the difference is 0." },
  ],
  patterns: [
    { name: "Two scans", text: "One scan finds the largest value and one finds the smallest value." },
    { name: "Replace all copies", text: "A substitution rewrites every matching digit, not just the first one." },
    { name: "Subtract at the end", text: "The answer is the difference of the two integers, compared as numbers." },
  ],
};
