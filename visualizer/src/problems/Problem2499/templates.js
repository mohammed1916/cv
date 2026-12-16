// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def min_unequal_cost(nums1, nums2):\n    n = len(nums1)\n    conflicts = [i for i in range(n) if nums1[i] == nums2[i]]\n    if not conflicts:\n        return 0\n    counts = {}\n    for i in conflicts:\n        counts[nums1[i]] = counts.get(nums1[i], 0) + 1\n    majority = max(counts, key=lambda v: counts[v])\n    cost = sum(conflicts)\n    need = 2 * counts[majority] - len(conflicts)\n    for j in range(n):\n        if need <= 0:\n            break\n        if nums1[j] != nums2[j] and nums1[j] != majority and nums2[j] != majority:\n            cost += j\n            need -= 1\n    if need > 0:\n        return -1\n    return cost\n";

const SIMILAR = [
  { number: 767, title: 'Reorganize String', relation: 'similar_to', pattern: 'one dominant value limits what can be arranged' },
  { number: 169, title: 'Majority Element', relation: 'general_pattern', pattern: 'detect a value that fills more than half the slots' },
];

export const template = {
  category: "Greedy",
  pattern: "Greedy + Array",
  templateName: "minimum-total-cost-to-make-arrays-unequal",
  title: "Minimum Total Cost to Make Arrays Unequal",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Free swap cost', text: 'If a swap cost something other than the index sum, replace the index in the cost and the borrowing choice.' },
    { name: 'No dominant value', text: 'When no value fills more than half of the conflicts, pair them off and pay only their indices.' },
  ],
  patterns: [
    { name: 'Forced indices', text: 'Every index where the arrays match must be swapped, and their indices are summed.' },
    { name: 'Borrow helpers', text: 'If one value dominates, take extra low indices where neither array has that value.' },
  ],
};
