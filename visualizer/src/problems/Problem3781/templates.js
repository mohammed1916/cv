// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def maximum_score_after_binary_swaps(nums, s):\n    n = len(nums)\n    ones = [i for i in range(n) if s[i] == '1']\n    if not ones:\n        return 0\n    NEG = float('-inf')\n    table = [nums[q] if q <= ones[0] else NEG for q in range(n)]\n    for p in ones[1:]:\n        nxt = [NEG] * n\n        prefix_best = NEG\n        for q in range(p + 1):\n            if q > 0:\n                prefix_best = max(prefix_best, table[q - 1])\n            if prefix_best > NEG:\n                nxt[q] = nums[q] + prefix_best\n        table = nxt\n    return int(max(table))\n";

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Table of best scores per target position',
  templateName: "maximum-score-after-binary-swaps",
  title: "Maximum Score After Binary Swaps",
  similarProblems: [
    { number: 2938, title: 'Separate Black and White Balls', relation: 'similar_to', pattern: 'ones moving in order through swaps' },
    { number: 1151, title: 'Minimum Swaps to Group All 1\'s Together', relation: 'similar_to', pattern: 'binary moves counted by position' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Move right', text: 'If ones can only move right, mirror the table.' },
    { name: 'Cost of a swap', text: 'Add a per-swap penalty to the transition when swaps are not free.' },
  ],
  patterns: [
    { name: 'Order is preserved', text: 'Ones keep their relative order, so the i-th one only moves to the i-th target.' },
    { name: 'Edge case', text: 'A string with no ones scores zero.' },
  ],
};
