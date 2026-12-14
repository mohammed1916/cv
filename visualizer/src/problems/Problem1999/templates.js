// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "from collections import deque\n\ndef smallest_greater_multiple(k, digit1, digit2):\n    cap = 2147483647\n    digits = sorted({digit1, digit2})\n    queue = deque(d for d in digits if d != 0)\n    while queue:\n        v = queue.popleft()\n        if v > k and v % k == 0:\n            return v\n        for d in digits:\n            nxt = v * 10 + d\n            if nxt <= cap:\n                queue.append(nxt)\n    return -1\n";

export const template = {
  category: "Math",
  pattern: "Math + Breadth-First Search",
  templateName: "smallest-greater-multiple-made-of-two-digits",
  title: "Smallest Greater Multiple Made of Two Digits",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Build numbers from two digits in ascending order with a queue, and stop at the first one that is a multiple of k above k." }],
};
