// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def min_unequal_cost(nums1, nums2):\n    n = len(nums1)\n    conflicts = [i for i in range(n) if nums1[i] == nums2[i]]\n    if not conflicts:\n        return 0\n    counts = {}\n    for i in conflicts:\n        counts[nums1[i]] = counts.get(nums1[i], 0) + 1\n    majority = max(counts, key=lambda v: counts[v])\n    cost = sum(conflicts)\n    need = 2 * counts[majority] - len(conflicts)\n    for j in range(n):\n        if need <= 0:\n            break\n        if nums1[j] != nums2[j] and nums1[j] != majority and nums2[j] != majority:\n            cost += j\n            need -= 1\n    if need > 0:\n        return -1\n    return cost\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy + Array",
  templateName: "minimum-total-cost-to-make-arrays-unequal",
  title: "Minimum Total Cost to Make Arrays Unequal",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Every index where the arrays match must be swapped; if one value dominates those indices, borrow extra indices with the smallest positions." }],
};
