// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def max_reachable(nums):\n    n = len(nums)\n    ans = []\n    for i in range(n):\n        seen = {i}\n        queue = [i]\n        best = nums[i]\n        while queue:\n            cur = queue.pop(0)\n            for j in range(n):\n                allowed = (j > cur and nums[j] < nums[cur]) or (j < cur and nums[j] > nums[cur])\n                if allowed and j not in seen:\n                    seen.add(j)\n                    queue.append(j)\n                    best = max(best, nums[j])\n        ans.append(best)\n    return ans\n";

export const template = {
  category: "Array",
  pattern: "Array + Graph",
  templateName: "jump-game-ix",
  title: "Jump Game IX",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "From each index, jump right only toward smaller values and left only toward larger values. The answer at each index is the largest value reachable." }],
};
