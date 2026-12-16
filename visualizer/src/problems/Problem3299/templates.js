// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1218, title: "Longest Arithmetic Subsequence of Given Difference", relation: "similar_to", pattern: "map keyed by value for the previous step" },
  { number: 446, title: "Arithmetic Slices II - Subsequence", relation: "similar_to", pattern: "count subsequences with maps by value" },
];

const CODE = "def sum_consecutive_subsequences(nums):\n    MOD = 1000000007\n    up_count, up_sum = {}, {}\n    down_count, down_sum = {}, {}\n    total = 0\n    for v in nums:\n        cu = 1 + up_count.get(v - 1, 0)\n        su = v * cu + up_sum.get(v - 1, 0)\n        cd = 1 + down_count.get(v + 1, 0)\n        sd = v * cd + down_sum.get(v + 1, 0)\n        up_count[v] = up_count.get(v, 0) + cu\n        up_sum[v] = up_sum.get(v, 0) + su\n        down_count[v] = down_count.get(v, 0) + cd\n        down_sum[v] = down_sum.get(v, 0) + sd\n        total += su + sd - v\n    return total % MOD\n\n\nif __name__ == \"__main__\":\n    import json\n    import sys\n    print(sum_consecutive_subsequences(json.loads(sys.stdin.read())))\n";

export const template = {
  category: "Array",
  pattern: "Array + Hash Table",
  templateName: "sum-of-consecutive-subsequences",
  title: "Sum of Consecutive Subsequences",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Direction", text: "Handle runs that go up by one and runs that go down by one separately." },
    { name: "Sums", text: "Store both the number of subsequences and their total sum per last value." },
    { name: "Single items", text: "Every element alone is a valid subsequence and adds its own value." },
  ],
  patterns: [
    { name: "Count and sum maps", text: "For each end value keep how many sequences end there and their sum." },
    { name: "Extend by one", text: "A value extends the sequences ending at value minus one or plus one." },
  ],
};
