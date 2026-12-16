// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = "def sum_by_set_bits(nums, k):\n    total = 0\n    for i in range(len(nums)):\n        if bin(i).count('1') == k:\n            total += nums[i]\n    return total\n";

export const template = {
  category: "Array",
  pattern: "Array + Bit Manipulation",
  templateName: "sum-of-values-at-indices-with-k-set-bits",
  title: "Sum of Values at Indices With K Set Bits",
  similarProblems: [
    { number: 1356, title: "Sort Integers by The Number of 1 Bits", relation: "similar_to", pattern: "use the set-bit count of a number as the key" },
    { number: 191, title: "Number of 1 Bits", relation: "prerequisite", pattern: "count set bits of one number" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Different bit rule", text: "Test for at least k bits or an even count by changing the comparison on the bit count." },
    { name: "Large index range", text: "Build bit counts incrementally as count[i] = count[i >> 1] + (i & 1) instead of recounting each index." },
  ],
  patterns: [
    { name: "Core idea", text: "Count the set bits of each index in binary and add the value at every index whose count equals k." },
    { name: "Bits of the index", text: "The test uses the index, not the value, so the value is only added when its position qualifies." },
    { name: "Single pass", text: "One scan with a bit count per index is enough; nothing needs sorting." },
  ],
};
