// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def sum_consecutive_subsequences(nums):\n    MOD = 1000000007\n    up_count, up_sum = {}, {}\n    down_count, down_sum = {}, {}\n    total = 0\n    for v in nums:\n        cu = 1 + up_count.get(v - 1, 0)\n        su = v * cu + up_sum.get(v - 1, 0)\n        cd = 1 + down_count.get(v + 1, 0)\n        sd = v * cd + down_sum.get(v + 1, 0)\n        up_count[v] = up_count.get(v, 0) + cu\n        up_sum[v] = up_sum.get(v, 0) + su\n        down_count[v] = down_count.get(v, 0) + cd\n        down_sum[v] = down_sum.get(v, 0) + sd\n        total += su + sd - v\n    return total % MOD\n\n\nif __name__ == \"__main__\":\n    import json\n    import sys\n    print(sum_consecutive_subsequences(json.loads(sys.stdin.read())))\n";

export const template = {
  category: "Array",
  pattern: "Array + Hash Table",
  templateName: "sum-of-consecutive-subsequences",
  title: "Sum of Consecutive Subsequences",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Process values left to right, keeping for each value the chains that rise or fall by one into it, and add their sums." }],
};
