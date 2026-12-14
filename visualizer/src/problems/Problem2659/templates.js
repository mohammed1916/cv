// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "from collections import deque\n\ndef count_operations(nums):\n    queue = deque(nums)\n    order = sorted(nums)\n    operations = 0\n    removed = 0\n    while queue:\n        operations += 1\n        if queue[0] == order[removed]:\n            queue.popleft()\n            removed += 1\n        else:\n            queue.rotate(-1)\n    return operations\n";

export const template = {
  category: "Queue",
  pattern: "Queue + Simulation",
  templateName: "make-array-empty",
  title: "Make Array Empty",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Rotate the front of a circular array to the back until its smallest value sits at the front, then remove it; count every operation until the array is empty." }],
};
