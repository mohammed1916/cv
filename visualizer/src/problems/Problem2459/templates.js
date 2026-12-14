// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def min_moves_to_sort(nums):\n    n = len(nums)\n    best = None\n    for zero_first in (True, False):\n        seen = [False] * n\n        total = 0\n        for start in range(n):\n            if seen[start]:\n                continue\n            length = 0\n            has_zero = False\n            i = start\n            while not seen[i]:\n                seen[i] = True\n                length += 1\n                if nums[i] == 0:\n                    has_zero = True\n                if zero_first:\n                    i = nums[i]\n                else:\n                    i = n - 1 if nums[i] == 0 else nums[i] - 1\n            if length > 1:\n                total += length - 1 if has_zero else length + 1\n        if best is None or total < best:\n            best = total\n    return best\n";

export const template = {
  category: "Array",
  pattern: "Array + Greedy",
  templateName: "sort-array-by-moving-items-to-empty-space",
  title: "Sort Array by Moving Items to Empty Space",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Split the moves into cycles of the target mapping: a cycle holding the empty slot costs its length minus one, any other costs its length plus one." }],
};
