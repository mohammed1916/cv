// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: alternating sum best path. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 152, title: "Maximum Product Subarray", relation: "similar_to", pattern: "track best and worst states" },
  { number: 53, title: "Maximum Subarray", relation: "similar_to", pattern: "best ending value" },
];

const CODE = "def max_alternating_value(start, n, m):\n    if n == 1:\n        return start\n    best = start\n    for first_up in (True, False):\n        value = start\n        up = first_up\n        for _ in range(n - 1):\n            if up:\n                value += m\n            else:\n                value -= 1\n            best = max(best, value)\n            up = not up\n    return best\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Alternating sum best path",
  templateName: "alternating-sum-best",
  title: "Maximum Value of an Alternating Sequence",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Alternating", text: "Signs alternate along the sequence." },
    { name: "Value", text: "Each value adds or subtracts." },
    { name: "Maximum", text: "The answer is the largest total." },
  ],
  patterns: [
    { name: "Two states", text: "Track best value ending with plus and minus." },
    { name: "Take the better", text: "Choose the larger state at each step." },
  ],
};
