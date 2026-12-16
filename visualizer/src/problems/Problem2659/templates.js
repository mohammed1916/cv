// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "from collections import deque\n\ndef count_operations(nums):\n    queue = deque(nums)\n    order = sorted(nums)\n    operations = 0\n    removed = 0\n    while queue:\n        operations += 1\n        if queue[0] == order[removed]:\n            queue.popleft()\n            removed += 1\n        else:\n            queue.rotate(-1)\n    return operations\n";

const SIMILAR = [
  { number: 1700, title: 'Number of Students Unable to Eat Lunch', relation: 'similar_to', pattern: 'rotate a queue until its front matches' },
  { number: 950, title: 'Reveal Cards In Increasing Order', relation: 'general_pattern', pattern: 'queue rotation mixed with removal' },
];

export const template = {
  category: "Queue",
  pattern: "Queue + Simulation",
  templateName: "make-array-empty",
  title: "Make Array Empty",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Faster counting', text: 'A sorted position list with a Fenwick tree counts the operations without rotating.' },
    { name: 'Other removal rule', text: 'Removing the largest first changes the order used to rotate.' },
  ],
  patterns: [
    { name: 'Rotate to the smallest', text: 'Rotate the front to the back until the smallest value is first.' },
    { name: 'Count every step', text: 'Each rotation and each removal counts as one operation.' },
  ],
};
