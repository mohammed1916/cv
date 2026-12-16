// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: prefix sums with bounded search. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2270, title: "Number of Ways to Split Array", relation: "variation_of", pattern: "prefix sums counted at each cut" },
  { number: 2563, title: "Count the Number of Fair Pairs", relation: "similar_to", pattern: "sorted values with a range count by binary search" },
  { number: 1248, title: "Count Number of Nice Subarrays", relation: "similar_to", pattern: "prefix counts with a pair check" },
];

const CODE = "def first_true(lo, hi, pred):\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if pred(mid):\n            hi = mid\n        else:\n            lo = mid + 1\n    return lo\n\ndef ways_to_split(nums):\n    MOD = 1000000007\n    n = len(nums)\n    prefix = [0]\n    for v in nums:\n        prefix.append(prefix[-1] + v)\n    total = prefix[n]\n    count = 0\n    for i in range(1, n - 1):\n        lo = first_true(i + 1, n, lambda j: prefix[j] >= 2 * prefix[i])\n        hi = first_true(i + 1, n, lambda j: 2 * prefix[j] > total + prefix[i]) - 1\n        if lo <= hi:\n            count += hi - lo + 1\n    return count % MOD\n";

export const template = {
  category: "Binary Search",
  pattern: "Prefix sums with bounded search",
  templateName: "prefix-bounded-search",
  title: "Ways to Split Array Into Three Subarrays",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Three parts", text: "Two cuts make three parts, so pairs of cut positions are counted." },
    { name: "Order rule", text: "Left sum must be at most middle sum, and middle at most right." },
    { name: "Modulo", text: "Counts are reduced by the modulus at each addition." },
  ],
  patterns: [
    { name: "Prefix sums", text: "Any part sum is a difference of two prefix values." },
    { name: "Binary search bounds", text: "For each left cut, find the first and last valid middle cut." },
    { name: "Add a range size", text: "A valid range contributes its length in one step." },
  ],
};
