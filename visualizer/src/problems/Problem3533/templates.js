// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: concatenation divisibility by count. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2025, title: "Maximum Number of Ways to Partition an Array", relation: "similar_to", pattern: "pair counts with modulo" },
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "pair lookup" },
];

const CODE = "def concatenated_divisibility(nums, k):\n    nums = sorted(nums)\n    n = len(nums)\n    shift = [10 ** len(str(x)) % k for x in nums]\n    full = (1 << n) - 1\n    dead = set()\n    order = []\n\n    def search(mask, r):\n        if mask == full:\n            return r == 0\n        if (mask, r) in dead:\n            return False\n        for i in range(n):\n            if mask >> i & 1:\n                continue\n            next_r = (r * shift[i] + nums[i]) % k\n            if search(mask | 1 << i, next_r):\n                order.append(nums[i])\n                return True\n        dead.add((mask, r))\n        return False\n\n    return order[::-1] if search(0, 0) else []\n";

export const template = {
  category: "Math",
  pattern: "Concatenation divisibility by count",
  templateName: "concat-divisibility",
  title: "Concatenated Divisibility",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Concatenation", text: "Numbers join in a chosen order." },
    { name: "Divisible", text: "The result must be divisible by the value." },
    { name: "Order", text: "Any order that works is valid." },
  ],
  patterns: [
    { name: "Modular sums", text: "Use remainders to test each join." },
    { name: "Search the order", text: "Try orders with a bitmask over items." },
  ],
};
