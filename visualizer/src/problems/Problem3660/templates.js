// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = "def max_reachable(nums):\n    n = len(nums)\n    ans = []\n    for i in range(n):\n        seen = {i}\n        queue = [i]\n        best = nums[i]\n        while queue:\n            cur = queue.pop(0)\n            for j in range(n):\n                allowed = (j > cur and nums[j] < nums[cur]) or (j < cur and nums[j] > nums[cur])\n                if allowed and j not in seen:\n                    seen.add(j)\n                    queue.append(j)\n                    best = max(best, nums[j])\n        ans.append(best)\n    return ans\n";

export const template = {
  category: 'Graph',
  pattern: 'Directional reachability search',
  templateName: "jump-game-ix",
  title: "Jump Game IX",
  similarProblems: [
    { number: 1306, title: 'Jump Game III', relation: 'similar_to', pattern: 'search over jumps from an index until nothing new is reached' },
    { number: 1345, title: 'Jump Game IV', relation: 'similar_to', pattern: 'breadth-first search over index jumps' },
    { number: 1340, title: 'Jump Game V', relation: 'similar_to', pattern: 'jumps limited by comparing values' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Both directions the same', text: 'If any direction may jump to any value, the answer is the same maximum for every index in a group.' },
    { name: 'Faster version', text: 'Use prefix maximums and suffix minimums to join neighbours instead of searching every pair.' },
  ],
  patterns: [
    { name: 'Visited set per start', text: 'Mark each reached index once so the search never loops.' },
    { name: 'Edge case', text: 'An index with no legal jump answers with its own value.' },
  ],
};
