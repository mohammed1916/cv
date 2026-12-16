// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Queue of numbers from two digits.
const CODE = "from collections import deque\n\ndef smallest_greater_multiple(k, digit1, digit2):\n    cap = 2147483647\n    digits = sorted({digit1, digit2})\n    queue = deque(d for d in digits if d != 0)\n    while queue:\n        v = queue.popleft()\n        if v > k and v % k == 0:\n            return v\n        for d in digits:\n            nxt = v * 10 + d\n            if nxt <= cap:\n                queue.append(nxt)\n    return -1\n";

export const template = {
  category: 'Breadth-First Search',
  pattern: 'Queue of numbers from two digits',
  templateName: 'smallest-greater-multiple-made-of-two-digits',
  title: 'Smallest Greater Multiple Made of Two Digits',
  similarProblems: [
    { number: 967, title: 'Numbers With Same Consecutive Differences', relation: 'similar_to', pattern: 'build numbers digit by digit with a queue' },
    { number: 1215, title: 'Stepping Numbers', relation: 'similar_to', pattern: 'generate numbers by extending digits' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Different digit set', text: 'Change the list of allowed digits.' },
    { name: 'Smaller than', text: 'Stop at the largest allowed value.' },
    { name: 'Remainder search', text: 'Search on remainders mod k to avoid large numbers.' },
  ],
  patterns: [
    { name: 'Ascending order', text: 'Extending in ascending digits gives numbers in ascending order.' },
    { name: 'Cap on size', text: 'Skip numbers above the 32-bit maximum.' },
    { name: 'Stop at the first', text: 'The first multiple above k is the smallest.' },
  ],
};
